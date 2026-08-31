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

import { notStrictEqual, ok, strictEqual } from "node:assert/strict";
import { beforeEach, describe, it, mock } from "node:test";

import type { LoggingStrategy } from "../Logger.js";
import { LOG_LEVELS, LoggerFactory, Settings } from "../index.js";

const digestSpy = mock.fn();
const strategy: LoggingStrategy = {
	digest: digestSpy
};

describe("LoggerFactory", () => {
	beforeEach(() => {
		Settings.LogStrategy = strategy;
		digestSpy.mock.resetCalls();
	});

	it("caches a logger on behalf of namespace", () => {
		const namespace = "cache-behavior";
		strictEqual(LoggerFactory.getLogger(namespace), LoggerFactory.getLogger(namespace));
	});

	it("creates one logger for each namespace", () => {
		notStrictEqual(LoggerFactory.getLogger("ns-1"), LoggerFactory.getLogger("ns-2"));
	});

	it("declares right log level against strategy", () => {
		const namespace = "log-level.test";

		for (const level of LOG_LEVELS) {
			const msg = `${level}: Hey hey from the test`;
			digestSpy.mock.resetCalls();

			switch (level) {
				case "trace":
					LoggerFactory.getLogger(namespace).trace(msg);
					break;
				case "log":
					LoggerFactory.getLogger(namespace).log(msg);
					break;
				case "info":
					LoggerFactory.getLogger(namespace).info(msg);
					break;
				case "warn":
					LoggerFactory.getLogger(namespace).warn(msg);
					break;
				case "error":
					LoggerFactory.getLogger(namespace).error(msg);
					break;
				default:
					throw new Error(`untested log level ${level}`);
			}

			strictEqual(digestSpy.mock.calls[0]?.arguments?.[0], namespace, `Level ${level} - namespace`);
			strictEqual(digestSpy.mock.calls[0]?.arguments?.[1], level, `Level ${level} - level`);
			ok(digestSpy.mock.calls[0]?.arguments?.[2] instanceof Date, `Level ${level} - Date`);
		}
	});

	it(`resorts to namespace ${LoggerFactory.rootNamespace} if none specified`, () => {
		const n = "";
		const logger = LoggerFactory.getLogger(n);

		ok(logger !== null);
		digestSpy.mock.resetCalls();

		logger.trace("x");

		strictEqual(
			digestSpy.mock.calls[0]?.arguments?.[0],
			LoggerFactory.rootNamespace,
			`Namespace passed in ${n} - namespace`
		);
		strictEqual(
			digestSpy.mock.calls[0]?.arguments?.[1],
			"trace",
			`Namespace passed in ${n} - level`
		);
		ok(digestSpy.mock.calls[0]?.arguments?.[2] instanceof Date, `Namespace passed in ${n} - Date`);
		strictEqual(digestSpy.mock.calls[0]?.arguments?.[3], "x", `Namespace passed in ${n} - Message`);
	});
});
