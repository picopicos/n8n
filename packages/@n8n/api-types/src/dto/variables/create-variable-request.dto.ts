import { z } from 'zod';

import { strictVariableKeySchema, variableTypeSchema, variableValueSchema } from './base.dto';
import { Z } from '../../zod-class';

export class CreateVariableRequestDto extends Z.class({
	key: strictVariableKeySchema,
	type: variableTypeSchema,
	value: variableValueSchema,
	projectId: z.string().max(36).optional(),
}) {}
