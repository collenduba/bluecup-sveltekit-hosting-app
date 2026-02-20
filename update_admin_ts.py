import sys

def main():
    try:
        with open('src/convex/admin.ts', 'r') as f:
            content = f.read()

        old_check = """	const adminEmails = process.env.ADMIN_EMAILS?.split(',') || [];

	if (!adminEmails.includes(user.email)) {
		console.warn(`[RBAC] Unauthorized admin access attempt by user ${user._id}`);
		throw new ConvexError('Unauthorized: User is not an admin');
	}"""

        new_check = """	const adminEmails = process.env.ADMIN_EMAILS?.split(',') || [];

	const isAdmin = adminEmails.includes(user.email) || (user as any).role === 'admin';

	if (!isAdmin) {
		console.warn(`[RBAC] Unauthorized admin access attempt by user ${user._id}`);
		throw new ConvexError('Unauthorized: User is not an admin');
	}"""

        if old_check in content:
            content = content.replace(old_check, new_check)
            with open('src/convex/admin.ts', 'w') as f:
                f.write(content)
            print("Successfully updated checkAdminAccess")
        else:
            print("Could not find checkAdminAccess block to replace")

    except Exception as e:
        print(e)

if __name__ == "__main__":
    main()
