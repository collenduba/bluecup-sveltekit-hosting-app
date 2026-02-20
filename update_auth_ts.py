import re

with open('src/convex/auth.ts', 'r') as f:
    content = f.read()

# Add imports
# The import block looks like:
# 	deviceAuthorization
# } from 'better-auth/plugins';
if "	admin," not in content:
    content = content.replace(
        "	deviceAuthorization\n} from 'better-auth/plugins';",
        "	deviceAuthorization,\n	admin,\n	twoFactor,\n	passkey\n} from 'better-auth/plugins';"
    )

# Add plugins
plugins_insertion = """
			...(AUTH_CONSTANTS.admin ? [admin()] : []),
			...(AUTH_CONSTANTS.twoFactor ? [twoFactor()] : []),
			...(AUTH_CONSTANTS.passkey ? [passkey()] : []),"""

if "AUTH_CONSTANTS.admin" not in content:
    # We target the end of the plugins array
    # The array ends with:
    # 		]
    # 	} satisfies BetterAuthOptions;

    # We need to be careful with indentation
    content = content.replace(
        "		]\n	} satisfies BetterAuthOptions;",
        f"{plugins_insertion}\n		]\n	}} satisfies BetterAuthOptions;"
    )

with open('src/convex/auth.ts', 'w') as f:
    f.write(content)
