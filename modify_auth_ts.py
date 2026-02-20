import sys

def main():
    try:
        with open('src/convex/auth.ts', 'r') as f:
            content = f.read()

        # Add imports
        imports_to_add = """
	admin,
	twoFactor,
	passkey,"""

        if "better-auth/plugins';" in content:
            content = content.replace("better-auth/plugins';", "better-auth/plugins';")
            # This is a bit weak. Let's find the import block.
            import_block_start = content.find("import {")
            better_auth_import = content.find("} from 'better-auth/plugins';")

            if better_auth_import != -1:
                # Insert imports before the closing brace
                insertion_point = better_auth_import
                content = content[:insertion_point] + imports_to_add + content[insertion_point:]

        # Add plugins to array
        plugins_start = content.find("plugins: [")
        if plugins_start != -1:
            convex_plugin = content.find("convex({", plugins_start)
            # Find the end of the convex plugin block to append after it, or just append at the end of the list
            # simpler to append at the end of the plugins array

            # We look for the closing bracket of plugins
            # But better to insert after convex plugin for clarity?
            # Or just append to the list.

            # Let's verify if we can just append at the end of the list
            # We need to find the last element and append there.

            # Let's simply replace "satisfies BetterAuthOptions;" with the new plugins and then the closing stuff.
            # But that's risky.

            # Let's search for "AUTH_CONSTANTS.deviceAuthorization" block and insert after it or before it.

            insertion_marker = "AUTH_CONSTANTS.deviceAuthorization"
            marker_pos = content.find(insertion_marker)

            if marker_pos != -1:
                 # Find the end of this block
                 # It ends with : [])
                 # Then there is a comma

                 # Let's just add to the end of the array.
                 # Find the last closing bracket of the array.
                 # It's inside createAuthOptions -> return { ... plugins: [ ... ] }

                 # Let's use string replacement for the plugins array end.
                 # The array ends before "satisfies BetterAuthOptions".

                 last_bracket = content.rfind("]")
                 if last_bracket != -1:
                     # This might find the wrong bracket if there are nested arrays.
                     # But plugins is likely the last property.
                     pass

        # New strategy: Use a more robust replacement pattern.
        # We will look for "satisfies BetterAuthOptions;" and insert the new plugins before the closing bracket of the plugins array.
        # The plugins array closes just before that.

        # Let's look at the file content again via head/tail to be sure.
        pass

    except Exception as e:
        print(e)

if __name__ == "__main__":
    main()
