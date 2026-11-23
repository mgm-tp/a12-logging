// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

import { expect } from "chai";
import { spy } from "sinon";

import { MultiLoggingStrategy } from "../../index.js";
import { LogLevel } from "../../lib/api.js";

/* oxlint-disable no-unused-expressions -- chai assertions like `expect(x).to.be.true` are expressions by design */
describe("MultiLoggingStrategy", () => {
	it(`spreads digest call to given strategies`, () => {
		const firstStrategy = {
			digest: spy()
		};
		const secondStrategy = {
			digest: spy()
		};

		const strategy = new MultiLoggingStrategy(firstStrategy, secondStrategy);

		const namespace = "ns";
		const logLevel = LogLevel.WARN;
		const message = "Hello World";
		const message2 = "and the outer space";
		const date = new Date();
		strategy.digest(namespace, logLevel, date, message, message2);

		expect(firstStrategy.digest.calledWithExactly(namespace, logLevel, date, message, message2)).to
			.be.true;
		expect(secondStrategy.digest.calledWithExactly(namespace, logLevel, date, message, message2)).to
			.be.true;
	});
});
