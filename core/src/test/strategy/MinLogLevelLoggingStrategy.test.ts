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

import { expect } from "chai";
import { spy } from "sinon";

import { MinLogLevelLoggingStrategy } from "../../index.js";
import type { LoggingStrategy } from "../../lib/api.js";
import { LogLevel } from "../../lib/api.js";

const strategySpy = spy();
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

/* eslint-disable @typescript-eslint/no-unused-expressions */
describe("MinLogLevelLoggingStrategy", () => {
	it(`uses log level ${LogLevel[LogLevel.LOG]} (${LogLevel.WARN}) as default`, () => {
		expect(new MinLogLevelLoggingStrategy(targetStrategy).logLevel).to.equal(LogLevel.WARN);
	});

	it(`accepts another log level after construction`, () => {
		const strategy = new MinLogLevelLoggingStrategy(targetStrategy);
		strategy.logLevel = LogLevel.WARN;
		expect(strategy.logLevel).to.equal(LogLevel.WARN);
	});

	describe("delegates only if allowed by loglevel", () => {
		function callAndExpect(
			strategy: LoggingStrategy,
			args: Parameters<LoggingStrategy["digest"]>,
			expectSuccess: boolean
		) {
			strategy.digest(...args);
			const check = expect(strategySpy.calledWith(...args)).to.be;
			expectSuccess ? check.true : check.false;
		}

		beforeEach(() => strategySpy.resetHistory());

		it(`${LogLevel[LogLevel.TRACE]} (${LogLevel.TRACE})`, () => {
			const fixture = createFixture(LogLevel.TRACE);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.TRACE, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.LOG, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.INFO, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.WARN, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.ERROR, new Date(), fixture.message],
				true
			);
		});

		it(`${LogLevel[LogLevel.LOG]} (${LogLevel.LOG})`, () => {
			const fixture = createFixture(LogLevel.LOG);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.TRACE, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.LOG, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.INFO, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.WARN, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.ERROR, new Date(), fixture.message],
				true
			);
		});

		it(`${LogLevel[LogLevel.INFO]} (${LogLevel.INFO})`, () => {
			const fixture = createFixture(LogLevel.INFO);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.TRACE, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.LOG, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.INFO, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.WARN, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.ERROR, new Date(), fixture.message],
				true
			);
		});

		it(`${LogLevel[LogLevel.WARN]} (${LogLevel.WARN})`, () => {
			const fixture = createFixture(LogLevel.WARN);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.TRACE, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.LOG, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.INFO, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.WARN, new Date(), fixture.message],
				true
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.ERROR, new Date(), fixture.message],
				true
			);
		});

		it(`${LogLevel[LogLevel.ERROR]} (${LogLevel.ERROR})`, () => {
			const fixture = createFixture(LogLevel.ERROR);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.TRACE, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.LOG, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.INFO, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.WARN, new Date(), fixture.message],
				false
			);
			callAndExpect(
				fixture.strategy,
				[fixture.namespace, LogLevel.ERROR, new Date(), fixture.message],
				true
			);
		});
	});
});
