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

import { ok } from "node:assert/strict";
import { beforeEach, describe, it, mock } from "node:test";

import type { LogLevel } from "../../Logger.js";
import { BaseConsoleLoggingStrategy } from "../../strategy/ConsoleStrategies.js";

import { wasCalledWith, wasNotCalled } from "../assertions.js";

const targetConsole = {
	...console,
	trace: mock.fn(),
	log: mock.fn(),
	info: mock.fn(),
	warn: mock.fn(),
	error: mock.fn()
} satisfies Console;
const namespace = "ns";
const message = "Hello World";

/** Reset all console mocks */
function resetConsoleMocks() {
	targetConsole.trace.mock.resetCalls();
	targetConsole.log.mock.resetCalls();
	targetConsole.info.mock.resetCalls();
	targetConsole.warn.mock.resetCalls();
	targetConsole.error.mock.resetCalls();
}

describe("BaseConsoleLoggingStrategy", () => {
	beforeEach(() => {
		resetConsoleMocks();
	});

	/**
	 * NAMESPACE OUTPUT RELATED TESTS
	 */
	it(`not passes namespace if option "outputNamespace" is set to false`, () => {
		const strategy = new BaseConsoleLoggingStrategy(targetConsole, {
			outputNamespace: false
		});

		// Namespace must not be passed to console
		strategy.digest(namespace, "info", new Date(), message);

		ok(wasCalledWith(targetConsole.info, message));
		strategy.digest("some other namespace", "info", new Date(), message);
		ok(wasCalledWith(targetConsole.info, message));
	});

	it(`passes namespace if option "outputNamespace" is set to true`, () => {
		const strategy = new BaseConsoleLoggingStrategy(targetConsole, {
			outputNamespace: true
		});

		strategy.digest(namespace, "info", new Date(), message);
		ok(wasCalledWith(targetConsole.info, namespace, message));

		strategy.digest("some other namespace", "info", new Date(), message);
		ok(wasCalledWith(targetConsole.info, "some other namespace", message));
	});

	it(`calls callback function passed as option "outputNamespace"`, () => {
		const namespaceCallback = (ns: string) => ns === namespace;
		const namespaceCallbackSpy = mock.fn(namespaceCallback);

		const strategy = new BaseConsoleLoggingStrategy(targetConsole, {
			outputNamespace: namespaceCallbackSpy
		});

		// First call with a namespace that our callback from above will return true for
		strategy.digest(namespace, "info", new Date(), message);
		ok(wasCalledWith(targetConsole.info, namespace, message));
		ok(wasCalledWith(namespaceCallbackSpy, namespace));

		namespaceCallbackSpy.mock.resetCalls();

		// First call with a namespace that our callback from above will return false for
		strategy.digest("some other namespace", "info", new Date(), message);
		// Namespace must not be passed to console
		ok(wasCalledWith(targetConsole.info, message));
		ok(wasCalledWith(namespaceCallbackSpy, "some other namespace"));
	});

	/**
	 * GENERAL TEST INFRASTRUCTURE
	 */
	const expectConsoleInteraction = (logLevel: LogLevel, ...expectedArgs: unknown[]) => {
		if (logLevel === "trace") {
			ok(wasCalledWith(targetConsole.trace, ...expectedArgs));
		} else {
			ok(wasNotCalled(targetConsole.trace));
		}
		if (logLevel === "log") {
			ok(wasCalledWith(targetConsole.log, ...expectedArgs));
		} else {
			ok(wasNotCalled(targetConsole.log));
		}

		if (logLevel === "info") {
			ok(wasCalledWith(targetConsole.info, ...expectedArgs));
		} else {
			ok(wasNotCalled(targetConsole.info));
		}
		if (logLevel === "warn") {
			ok(wasCalledWith(targetConsole.warn, ...expectedArgs));
		} else {
			ok(wasNotCalled(targetConsole.warn));
		}
		if (logLevel === "error") {
			ok(wasCalledWith(targetConsole.error, ...expectedArgs));
		} else {
			ok(wasNotCalled(targetConsole.error));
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
	it(`delegates to given console for "trace" - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace("trace");
	});

	it(`delegates to given console for "trace" - Message only`, () => {
		testMessageOnly("trace");
	});

	it(`delegates to given console for "trace" - Message and Error`, () => {
		testMessageAndError("trace");
	});

	it(`delegates to given console for "trace" - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace("trace");
	});

	/**
	 * LOG
	 */
	it(`delegates to given console for "log" - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace("log");
	});

	it(`delegates to given console for "log" - Message only`, () => {
		testMessageOnly("log");
	});

	it(`delegates to given console for "log" - Message and Error`, () => {
		testMessageAndError("log");
	});

	it(`delegates to given console for "log" - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace("log");
	});

	/**
	 * INFO
	 */
	it(`delegates to given console for "info" - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace("info");
	});

	it(`delegates to given console for "info" - Message only`, () => {
		testMessageOnly("info");
	});

	it(`delegates to given console for "info" - Message and Error`, () => {
		testMessageAndError("info");
	});

	it(`delegates to given console for "info" - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace("info");
	});

	/**
	 * WARN
	 */
	it(`delegates to given console for "warn" - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace("warn");
	});

	it(`delegates to given console for "warn" - Message only`, () => {
		testMessageOnly("warn");
	});

	it(`delegates to given console for "warn" - Message and Error`, () => {
		testMessageAndError("warn");
	});

	it(`delegates to given console for "warn" - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace("warn");
	});

	/**
	 * ERROR
	 */
	it(`delegates to given console for "error" - Message only, without namespace`, () => {
		testMessageOnlyWithoutNamespace("error");
	});

	it(`delegates to given console for "error" - Message only`, () => {
		testMessageOnly("error");
	});

	it(`delegates to given console for "error" - Message and Error`, () => {
		testMessageAndError("error");
	});

	it(`delegates to given console for "error" - Message and Error, without namespace`, () => {
		testMessageAndErrorWithoutNamespace("error");
	});
});
