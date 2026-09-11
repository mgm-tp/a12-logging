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

import { BaseConsoleLoggingStrategy } from "../../index.js";
import { LogLevel } from "../../lib/api.js";

const targetConsole = {
	...console,
	trace: spy(),
	log: spy(),
	info: spy(),
	warn: spy(),
	error: spy()
} satisfies Console;
const namespace = "ns";
const message = "Hello World";

/* eslint-disable @typescript-eslint/no-unused-expressions */
describe("BaseConsoleLoggingStrategy", () => {
	afterEach(() => {
		targetConsole.trace.resetHistory();
		targetConsole.log.resetHistory();
		targetConsole.info.resetHistory();
		targetConsole.warn.resetHistory();
		targetConsole.error.resetHistory();
	});

	/**
	 * NAMESPACE OUTPUT RELATED TESTS
	 */
	it(`not passes namespace if option "outputNamespace" is set to false`, () => {
		const strategy = new BaseConsoleLoggingStrategy(targetConsole, {
			outputNamespace: false
		});

		// Namespace must not be passed to console
		strategy.digest(namespace, LogLevel.INFO, new Date(), message);

		expect(targetConsole.info.calledWith(message)).to.be.true;
		strategy.digest("some other namespace", LogLevel.INFO, new Date(), message);
		expect(targetConsole.info.calledWith(message)).to.be.true;
	});

	it(`passes namespace if option "outputNamespace" is set to true`, () => {
		const strategy = new BaseConsoleLoggingStrategy(targetConsole, {
			outputNamespace: true
		});

		strategy.digest(namespace, LogLevel.INFO, new Date(), message);
		expect(targetConsole.info.calledWith(namespace, message)).to.be.true;

		strategy.digest("some other namespace", LogLevel.INFO, new Date(), message);
		expect(targetConsole.info.calledWith("some other namespace", message)).to.be.true;
	});

	it(`calls callback function passed as option "outputNamespace"`, () => {
		const namespaceCallback = (ns: string) => ns === namespace;
		const namespaceCallbackSpy = spy(namespaceCallback);

		const strategy = new BaseConsoleLoggingStrategy(targetConsole, {
			outputNamespace: namespaceCallbackSpy
		});

		// First call with a namespace that our callback from above will return true for
		strategy.digest(namespace, LogLevel.INFO, new Date(), message);
		expect(targetConsole.info.calledWith(namespace, message)).to.be.true;
		expect(namespaceCallbackSpy.calledWith(namespace)).to.be.true;

		namespaceCallbackSpy.resetHistory();

		// First call with a namespace that our callback from above will return true for
		strategy.digest("some other namespace", LogLevel.INFO, new Date(), message);
		// Namespace must not be passed to console
		expect(targetConsole.info.calledWith(message)).to.be.true;
		expect(namespaceCallbackSpy.calledWith("some other namespace")).to.be.true;
	});

	/**
	 * GENERAL TEST INFRASTRUCTURE
	 */
	const expectConsoleInteraction = (logLevel: LogLevel, ...expectedArgs: unknown[]) => {
		if (logLevel === LogLevel.TRACE) {
			expect(targetConsole.trace.calledWith(...expectedArgs)).to.be.true;
		} else {
			expect(targetConsole.trace.notCalled).to.be.true;
		}
		if (logLevel === LogLevel.LOG) {
			expect(targetConsole.log.calledWith(...expectedArgs)).to.be.true;
		} else {
			expect(targetConsole.log.notCalled).to.be.true;
		}

		if (logLevel === LogLevel.INFO) {
			expect(targetConsole.info.calledWith(...expectedArgs)).to.be.true;
		} else {
			expect(targetConsole.info.notCalled).to.be.true;
		}
		if (logLevel === LogLevel.WARN) {
			expect(targetConsole.warn.calledWith(...expectedArgs)).to.be.true;
		} else {
			expect(targetConsole.warn.notCalled).to.be.true;
		}
		if (logLevel === LogLevel.ERROR) {
			expect(targetConsole.error.calledWith(...expectedArgs)).to.be.true;
		} else {
			expect(targetConsole.error.notCalled).to.be.true;
		}
	};

	const testMessageOnlyWithoutNamespace = (logLevel: LogLevel) => {
		const strategy = new BaseConsoleLoggingStrategy(targetConsole, {
			outputNamespace: false
		});

		strategy.digest(namespace, logLevel, new Date(), message);

		expectConsoleInteraction(logLevel, message);
	};

	const testMessageAndError = (logLevel: LogLevel) => {
		const strategy = new BaseConsoleLoggingStrategy(targetConsole);
		const error = new Error("Haha");

		strategy.digest(namespace, logLevel, new Date(), "Hello World", error);

		expectConsoleInteraction(logLevel, namespace, message, error);
	};

	const testMessageAndErrorWithoutNamespace = (logLevel: LogLevel) => {
		const strategy = new BaseConsoleLoggingStrategy(targetConsole, {
			outputNamespace: false
		});
		const error = new Error("Haha");

		strategy.digest(namespace, logLevel, new Date(), "Hello World", error);

		expectConsoleInteraction(logLevel, message, error);
	};

	const testMessageOnly = (logLevel: LogLevel) => {
		const strategy = new BaseConsoleLoggingStrategy(targetConsole);

		strategy.digest(namespace, logLevel, new Date(), message);

		expectConsoleInteraction(logLevel, namespace, message);
	};

	/**
	 * TRACE
	 */
	it(`delegates to given console for: ${LogLevel[LogLevel.TRACE]} (${LogLevel.TRACE}) - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace(LogLevel.TRACE);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.TRACE]} (${LogLevel.TRACE}) - Message only`, () => {
		testMessageOnly(LogLevel.TRACE);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.TRACE]} (${LogLevel.TRACE}) - Message and Error`, () => {
		testMessageAndError(LogLevel.TRACE);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.TRACE]} (${LogLevel.TRACE}) - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace(LogLevel.TRACE);
	});

	/**
	 * LOG
	 */
	it(`delegates to given console for: ${LogLevel[LogLevel.LOG]} (${LogLevel.LOG}) - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace(LogLevel.LOG);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.LOG]} (${LogLevel.LOG}) - Message only`, () => {
		testMessageOnly(LogLevel.LOG);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.LOG]} (${LogLevel.LOG}) - Message and Error`, () => {
		testMessageAndError(LogLevel.LOG);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.LOG]} (${LogLevel.LOG}) - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace(LogLevel.LOG);
	});

	/**
	 * INFO
	 */
	it(`delegates to given console for: ${LogLevel[LogLevel.INFO]} (${LogLevel.INFO}) - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace(LogLevel.INFO);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.INFO]} (${LogLevel.INFO}) - Message only`, () => {
		testMessageOnly(LogLevel.INFO);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.INFO]} (${LogLevel.INFO}) - Message and Error`, () => {
		testMessageAndError(LogLevel.INFO);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.INFO]} (${LogLevel.INFO}) - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace(LogLevel.INFO);
	});

	/**
	 * WARN
	 */
	it(`delegates to given console for: ${LogLevel[LogLevel.WARN]} (${LogLevel.WARN}) - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace(LogLevel.WARN);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.WARN]} (${LogLevel.WARN}) - Message only`, () => {
		testMessageOnly(LogLevel.WARN);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.WARN]} (${LogLevel.WARN}) - Message and Error`, () => {
		testMessageAndError(LogLevel.WARN);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.WARN]} (${LogLevel.WARN}) - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace(LogLevel.WARN);
	});

	/**
	 * ERROR
	 */
	it(`delegates to given console for: ${LogLevel[LogLevel.ERROR]} (${LogLevel.ERROR}) - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace(LogLevel.ERROR);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.ERROR]} (${LogLevel.ERROR}) - Message only`, () => {
		testMessageOnly(LogLevel.ERROR);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.ERROR]} (${LogLevel.ERROR}) - Message and Error`, () => {
		testMessageAndError(LogLevel.ERROR);
	});

	it(`delegates to given console for: ${LogLevel[LogLevel.ERROR]} (${LogLevel.ERROR}) - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace(LogLevel.ERROR);
	});
});
