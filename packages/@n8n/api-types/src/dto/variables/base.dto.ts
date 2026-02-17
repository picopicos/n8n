import { z } from 'zod';

export const VARIABLE_KEY_REGEX = /^[A-Za-z0-9_]+$/;
export const VARIABLE_KEY_MAX_LENGTH = 50;
export const VALUE_MAX_LENGTH = 1000;
export const TYPE_ENUM = ['string'] as const;
export const TYPE_DEFAULT: (typeof TYPE_ENUM)[number] = 'string';

/**
 * Exists for the update endpoint, where variables that existed before we added the VARIABLE_KEY_REGEX
 * should still be possible to be saved with their old "invalid" key
 */
export const variableKeySchema = z
	.string()
	.min(1, 'key must be at least 1 character long')
	.max(VARIABLE_KEY_MAX_LENGTH, 'key cannot be longer than 50 characters')
	.regex(VARIABLE_KEY_REGEX, 'key can only contain characters A-Za-z0-9_');

export const variableValueSchema = z
	.string()
	.max(VALUE_MAX_LENGTH, `value cannot be longer than ${VALUE_MAX_LENGTH} characters`);

export const variableTypeSchema = z.enum(TYPE_ENUM).default(TYPE_DEFAULT);

export const strictVariableKeySchema = z
	.string()
	.min(1, 'key must be at least 1 character long')
	.max(VARIABLE_KEY_MAX_LENGTH, 'key cannot be longer than 50 characters')
	.regex(VARIABLE_KEY_REGEX, 'key can only contain letters, numbers, and underscores (A-Za-z0-9_)');
