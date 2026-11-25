'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'vendor/'
	] ),

	{
		extends: [ wikimedia( 'common', 'mediawiki' ) ],
		rules: {
			'no-shadow': 'warn'
		}
	}
] );
