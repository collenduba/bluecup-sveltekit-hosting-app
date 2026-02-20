import sys

def main():
    try:
        with open('src/convex/auth.ts', 'r') as f:
            content = f.read()

        # Fix missing comma
        # Look for the pattern where deviceAuthorization ends and admin starts
        # It looks like:
        # 				: [])
        #
        # 			...(AUTH_CONSTANTS.admin

        # We can search for the specific substring
        target = ": [])\n\n\t\t\t...(AUTH_CONSTANTS.admin"
        replacement = ": []),\n\t\t\t...(AUTH_CONSTANTS.admin"

        if target in content:
            content = content.replace(target, replacement)
            print("Fixed missing comma using exact match")
        else:
            # Try a looser match
            # Find index of `...(AUTH_CONSTANTS.admin`
            idx = content.find("...(AUTH_CONSTANTS.admin")
            if idx != -1:
                # Look backwards for the previous non-whitespace character
                prev_idx = idx - 1
                while prev_idx >= 0 and content[prev_idx].isspace():
                    prev_idx -= 1

                if content[prev_idx] != ',':
                    # Insert comma after prev_idx
                    content = content[:prev_idx+1] + "," + content[prev_idx+1:]
                    print("Fixed missing comma using dynamic match")
            else:
                 print("Could not find admin block")

        with open('src/convex/auth.ts', 'w') as f:
            f.write(content)

    except Exception as e:
        print(e)

if __name__ == "__main__":
    main()
