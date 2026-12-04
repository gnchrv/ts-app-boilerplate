import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import perfectionist from 'eslint-plugin-perfectionist'

export default [
    pluginJs.configs.recommended,
    ...tseslint.configs.recommended,
    { languageOptions: { globals: globals.node } },
    {

        // A list of files to lint
        files: ['**/*.{js,mjs,cjs,ts}'],

        // Custom plugins
        plugins: { perfectionist },

        // Custom rules
        rules: {

            // Report variables, functions and imports that the code never uses
            '@typescript-eslint/no-unused-vars': 'warn',

            // Do not put a semicolon at the end of a statement
            'semi': ['warn', 'never'],

            // Indent with 4 spaces, including `case` inside `switch`
            'indent': ['warn', 4, { 'SwitchCase': 1 }],

            // End every file with a newline
            'eol-last': ['warn', 'always'],

            // Do not put a comma after the last item of a multi-line list or object
            'comma-dangle': ['warn', 'never'],

            // Report expressions that have no effect, such as `a === 2` on its own line or a function name without `()`
            '@typescript-eslint/no-unused-expressions': 'warn',

            // Allow unusual whitespace characters anywhere, including non-breaking spaces in comments
            'no-irregular-whitespace': 'off',

            // Use single quotes. Allow template literals, and double quotes when a string contains a single quote, as in "it's"
            'quotes': ['warn', 'single', {
                allowTemplateLiterals: true,
                avoidEscape: true
            }],

            // Require a blank line above every comment, including the first comment in a code block or an object
            'lines-around-comment': ['warn', {
                beforeLineComment: true,
                beforeBlockComment: true,

                // Do not require the blank line after the opening bracket of an array or class
                allowArrayStart: true,
                allowClassStart: true
            }],

            // Sort imports by line length, with no blank lines between them
            'perfectionist/sort-imports': ['warn', {
                newlinesBetween: 0,
                type: 'line-length'
            }]
        }
    },
    {

        /* A list of files and directories to ignore. To affect @typescript-eslint config, this directive should be placed at the top level of the configuration array, not inside the object that specifies the files to lint */
        ignores: ['dist/**/*']
    }
]
