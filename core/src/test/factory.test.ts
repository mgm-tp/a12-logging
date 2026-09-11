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

import type { LoggingStrategy } from "../api.js";
import { LoggerFactory, Settings } from "../index.js";
import { LogLevel } from "../lib/api.js";

const digestSpy = spy();
const strategy: LoggingStrategy = {
	digest: digestSpy
};

/* eslint-disable @typescript-eslint/no-unused-expressions */
describe("LoggerFactory", () => {
	beforeEach(() => {
		Settings.LogStrategy = strategy;
		digestSpy.resetHistory();
	});

	it("caches a logger on behalf of namespace", () => {
		const namespace = "cache-behavior";
		expect(LoggerFactory.getLogger(namespace)).to.equal(LoggerFactory.getLogger(namespace));
	});

	it("creates one logger for each namespace", () => {
		expect(LoggerFactory.getLogger("ns-1")).to.not.equal(LoggerFactory.getLogger("ns-2"));
	});

	it("declares right log level against strategy", () => {
		const namespace = "log-level.test";

		for (const level in LogLevel) {
			if (typeof level === "string" && level.match(/^[A-Z]+$/)) {
				const msg = `${level}: Hey hey from the test`;
				digestSpy.resetHistory();

				const numericLevel = LogLevel[level];

				switch (level) {
					case "TRACE":
						LoggerFactory.getLogger(namespace).trace(msg);
						break;
					case "LOG":
						LoggerFactory.getLogger(namespace).log(msg);
						break;
					case "INFO":
						LoggerFactory.getLogger(namespace).info(msg);
						break;
					case "WARN":
						LoggerFactory.getLogger(namespace).warn(msg);
						break;
					case "ERROR":
						LoggerFactory.getLogger(namespace).error(msg);
						break;
					default:
						throw new Error(`untested log level ${level}`);
				}

				expect(digestSpy.firstCall.args[0], `Level ${level} - namespace`).to.equal(namespace);
				expect(digestSpy.firstCall.args[1], `Level ${level} - numeric level`).to.equal(
					numericLevel
				);
				expect(digestSpy.firstCall.args[2], `Level ${level} - Date`).to.be.instanceOf(Date);
			}
		}
	});

	it(`resorts to namespace ${LoggerFactory.rootNamespace} if none specified`, () => {
		const n = "";
		const logger = LoggerFactory.getLogger(n);

		expect(logger).to.not.be.null;
		digestSpy.resetHistory();

		logger.trace("x");

		expect(digestSpy.firstCall.args[0], `Namespace passed in ${n} - namespace`).to.equal(
			LoggerFactory.rootNamespace
		);
		expect(digestSpy.firstCall.args[1], `Namespace passed in ${n} - numeric level`).to.equal(
			LogLevel.TRACE
		);
		expect(digestSpy.firstCall.args[2], `Namespace passed in ${n} - Date`).to.be.instanceOf(Date);
		expect(digestSpy.firstCall.args[3], `Namespace passed in ${n} - Message`).to.be.equal("x");
	});
});
