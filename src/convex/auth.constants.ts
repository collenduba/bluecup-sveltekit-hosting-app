import type { AuthConstants } from './auth.constants.types';

export const AUTH_CONSTANTS: AuthConstants = {
	sendEmails: true,
	validateEmails: true,
	organizations: true,
	apiKeys: true,
	deviceAuthorization: true,
	admin: true,
	twoFactor: true,
	passkey: true,
	providers: {
		github: true,
		google: true,
		apple: true,
		password: true
	},
	terms: '/terms',
	privacy: '/privacy'
};
