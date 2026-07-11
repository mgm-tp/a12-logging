/*
 * SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
 *
 * Copyright (c) 2012-2026 mgm technology partners GmbH
 *
 * Dual License
 * ------------
 * This source file is part of the mgm A12 Platform and available under
 * a choice of two different licenses:
 *
 * 1. Open-Source License – EUPL v1.2
 *    You may redistribute and/or modify this file under the terms of the
 *    European Union Public License, version 1.2 - see https://eupl.eu/.
 *
 * 2. Commercial License
 *    Alternatively, you may obtain a commercial license from
 *    mgm technology partners GmbH, that permits use of this software
 *    under different terms (including support and maintenance services).
 *
 *    Please contact a12-license@mgm-tp.com for more information.
 *
 * You must select and comply with exactly one of the above license options.
 *
 * Warranty Disclaimer (applies to either option)
 * ----------------------------------------------
 * THIS SOFTWARE IS PROVIDED “AS IS” AND WITHOUT WARRANTY OF ANY KIND,
 * WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NON-INFRINGEMENT, EXCEPT WHERE SUCH DISCLAIMERS ARE HELD TO BE
 * LEGALLY INVALID. SEE THE RESPECTIVE LICENSE TEXT FOR DETAILS.
 */

import { describe, it, mock } from "node:test";
import { deepStrictEqual } from "node:assert/strict";

import type { LogLevel } from "../../Logger.js";
import { MultiLoggingStrategy } from "../../strategy/MultiLoggingStrategy.js";

describe("MultiLoggingStrategy", () => {
	it(`spreads digest call to given strategies`, () => {
		const firstStrategy = {
			digest: mock.fn()
		};
		const secondStrategy = {
			digest: mock.fn()
		};

		const strategy = new MultiLoggingStrategy(firstStrategy, secondStrategy);

		const namespace = "ns";
		const logLevel = "warn" satisfies LogLevel;
		const message = "Hello World";
		const message2 = "and the outer space";
		const date = new Date();
		strategy.digest(namespace, logLevel, date, message, message2);

		deepStrictEqual(firstStrategy.digest.mock.calls.at(0)?.arguments, [
			namespace,
			logLevel,
			date,
			message,
			message2
		]);
		deepStrictEqual(secondStrategy.digest.mock.calls.at(0)?.arguments, [
			namespace,
			logLevel,
			date,
			message,
			message2
		]);
	});
});
