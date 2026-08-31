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
 * 1. Open-Source License - EUPL v1.2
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
 * THIS SOFTWARE IS PROVIDED "AS IS" AND WITHOUT WARRANTY OF ANY KIND,
 * WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NON-INFRINGEMENT, EXCEPT WHERE SUCH DISCLAIMERS ARE HELD TO BE
 * LEGALLY INVALID. SEE THE RESPECTIVE LICENSE TEXT FOR DETAILS.
 */

import { strictEqual } from "node:assert/strict";
import { beforeEach, describe, it, mock } from "node:test";

import type { LoggingStrategy, LogLevel } from "../../Logger.js";
import { MinLogLevelLoggingStrategy } from "../../strategy/MinLogLevelLoggingStrategy.js";

import { wasCalledWith } from "../assertions.js";

const strategySpy = mock.fn();
const targetStrategy: LoggingStrategy = {
	digest: strategySpy
};

const createFixture = (logLevel?: LogLevel) => {
	return {
		strategy: new MinLogLevelLoggingStrategy(targetStrategy, logLevel),
		namespace: "ns",
		message: "Hello"
	};
};

describe("MinLogLevelLoggingStrategy", () => {
	beforeEach(() => {
		strategySpy.mock.resetCalls();
	});

	it(`uses log level "warn" as default`, () => {
		strictEqual(new MinLogLevelLoggingStrategy(targetStrategy).logLevel, "warn");
	});

	it(`accepts another log level after construction`, () => {
		const strategy = new MinLogLevelLoggingStrategy(targetStrategy);
		strategy.logLevel = "info";
		strictEqual(strategy.logLevel, "info");
	});

	describe("delegates only if allowed by loglevel", () => {
		function callAndExpect(
			strategy: LoggingStrategy,
			args: Parameters<LoggingStrategy["digest"]>,
			expectSuccess: boolean
		) {
			strategySpy.mock.resetCalls();
			strategy.digest(...args);
			const wasCalled = wasCalledWith(strategySpy, ...args);
			strictEqual(wasCalled, expectSuccess);
		}

		it(`trace`, () => {
			const fixture = createFixture("trace");
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "trace", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "log", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "info", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "warn", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "error", new Date(), fixture.message],
				true
			);
		});

		it(`log`, () => {
			const fixture = createFixture("log");
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "trace", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "log", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "info", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "warn", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "error", new Date(), fixture.message],
				true
			);
		});

		it(`info`, () => {
			const fixture = createFixture("info");
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "trace", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "log", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "info", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "warn", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "error", new Date(), fixture.message],
				true
			);
		});

		it(`warn`, () => {
			const fixture = createFixture("warn");
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "trace", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "log", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "info", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "warn", new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "error", new Date(), fixture.message],
				true
			);
		});

		it(`error`, () => {
			const fixture = createFixture("error");
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "trace", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "log", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "info", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "warn", new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, "error", new Date(), fixture.message],
				true
			);
		});
	});
});
