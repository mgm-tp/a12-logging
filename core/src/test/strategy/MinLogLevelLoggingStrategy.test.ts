// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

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

/* oxlint-disable no-unused-expressions -- chai assertions like `expect(x).to.be.true` are expressions by design */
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
