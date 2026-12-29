// Cookie Clicker mobile v8 production. This file does not change desktop gains.
(function () {
	"use strict";

	// Mobile cookie powers differ from the desktop data, even for matching IDs.
	var cookieIds = {
		1: "33,34,35,36,448,560,589,476",
		2: "37,38,39,40,41,42,80,81,88,89,90,92,93,94,95,96,97,98,104,105,106,107,125,126,127,128,150,151,344,463,502,503,504,134,135,136,137,138,139,140,143,144,145,146,147,148,149,470,471,612,618,619,726,727,728,824",
		3: "120,121,122,123,202,203,204,205,206,207,230,231,258,259,260,261,262,263,401,402,553,725",
		4: "55,56,256,257,338,339,340,341,342,343,345,346,347,348,349,350,351,352,403,404,405,406,407,444,445,446,447,453,454,455,456,457,458,464,465,466,467,468,469,498,499,500,501,535,536,543,544,545,546,547,548,549,550,551,552,554,556,557,558,559,611,866",
		5: "538,555,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,330,607,608,609,610,614,615,616,617,620,652,653,654,655,656,657,658,678,679,680,681,682,721,722,723,724,807,808,809,810,811,812,813,814,815,816,818,820,821,822,823,867,868,869,870,871,872",
		10: "590,334,335,336,337,400,472,477,478,479,497,659,699,767,862"
	};
	var buildingIds = "7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,44,45,46,47,48,49,50,51,99,100,101,102,110,111,112,113,114,115,116,117,118,175,176,177,178,179,192,193,194,195,196,197,198,199,200,201,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,416,417,418,419,420,421,422,423,428,429,430,431,432,433,434,435,436,437,438,439,440,441,480,481,482,483,484,485,486,487,488,489,490,491,492,493,506,507,508,509,510,511,512,513,514,515,516,517,518,519,522,523,524,525,526,527,528,529,530,531,532,662,700,743,840,663,701,744,841,664,702,745,842,665,703,746,843,666,704,747,844,667,705,748,845,668,706,749,846,669,707,750,847,670,708,751,848,671,709,752,849,672,710,753,850,673,711,754,851,674,712,755,852,675,713,756,853,676,714,757,854,594,595,596,597,598,599,600,601,602,603,604,677,715,758,855,684,685,686,687,688,689,690,691,692,693,694,695,716,759,856,730,731,732,733,734,735,736,737,738,739,740,741,742,760,857,826,827,828,829,830,831,832,833,834,835,836,837,838,839,858";
	var grandmaIds = "57,58,59,60,61,62,63,103,180,250,251,252,415,521,593,683,729,825";
	var synergyIds = "369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,424,443,533,534,605,606,696,697,761,762,859,860";
	var mice = "75,76,77,78,119,190,191,366,367,427,460,461,661,765,874";
	var kittens = [[31, 0.1], [32, 0.125], [54, 0.15], [108, 0.175], [187, 0.2], [320, 0.2], [321, 0.2], [322, 0.2], [425, 0.2], [442, 0.175], [462, 0.15], [494, 0.125], [613, 0.115], [766, 0.11], [865, 0.105], [291, 0.1], [641, 0.05]];
	var baseCps = [0.1, 1, 8, 47, 260, 1400, 7800, 44000, 260000, 1600000, 10000000, 65000000, 430000000, 2900000000, 21000000000, 150000000000, 1100000000000, 8300000000000, 64000000000000, 510000000000000];

	// IDs defined in mobile v8; ID 638 exists in saves but is unimplemented.
	var achievementRanges = [
		[0, 28], [30, 69], [72, 77], [79, 91], [100, 131], [133, 158],
		[161, 169], [171, 265], [273, 306], [325, 335], [337, 366],
		[368, 377], [383, 395], [397, 426], [428, 431], [433, 446],
		[448, 456], [465, 490], [492, 524], [526, 536], [539, 554],
		[556, 579], [581, 587], [590, 596], [598, 616], [618, 636], [638, 642]
	];
	var achievementNames = {
		234: "Cookiehertz: a really, really tasty hertz",
		340: "Defense of the ancients"
	};
	var achievementDescriptions = {
		76: "Dislodge the cookie, then dunk it into the milk.<br>Unlocks the <b>Dislodge cookie</b> setting.",
		127: "Own <b>2,000</b> buildings.",
		130: "Own <b>every Valentine-themed cookie</b>.",
		204: "Tap this achievement's slot.",
		243: "Peruse the news.",
		247: "Own <b>300</b> upgrades and <b>3,000</b> buildings.",
		430: "Own <b>400</b> upgrades and <b>4,000</b> buildings.",
		0: "Bake <b>100</b> cookies in one ascension.",
		162: "To summarize: really...",
		500: "Ascend in a VR cookie universe.<q>prototype #810657</q>",
		65: "Own at least 128 of the most expensive object.",
		66: "Own at least 10 of each object.",
		76: "Dislodge the cookie, then dunk it into the milk.<br>Unlocks the <b>Dislodge cookie</b> setting.<q>You did it!</q>",
		127: "Own <b>2,000</b> buildings.<q></q>",
		204: "Tap this achievement's slot.<q>All you had to do was ask.</q>",
		243: "Peruse the news.<q></q>",
		247: "Own <b>300</b> upgrades and <b>3,000</b> buildings.<q></q>",
		430: "Own <b>400</b> upgrades and <b>4,000</b> buildings.<q></q>"
	};
	var upgradeDescriptions = {
		36: "Cookie production <b>+1%</b>.",
		55: "Cookie production <b>+4%</b>.",
		56: "Cookie production <b>+4%</b>.",
		64: "Unlocks research in the Special tab.",
		74: "Contains the wrath of the elders, at least for a while.",
		75: "Cookie production <b>+1%</b>.<q>Ooh, shiny.</q>",
		169: "Cookie production <b>+3%</b>.",
		170: "Cookie production <b>+3%</b>.",
		171: "Cookie production <b>+3%</b>.",
		172: "Cookie production <b>+3%</b>.",
		173: "Cookie production <b>+3%</b>.",
		174: "Cookie production <b>+3%</b>.",
		256: "Cookie production <b>+4%</b>.",
		257: "Cookie production <b>+4%</b>.",
		264: "Allows you to manage permanent upgrade slots.",
		265: "Allows you to manage permanent upgrade slots.",
		266: "Allows you to manage permanent upgrade slots.",
		267: "Allows you to manage permanent upgrade slots.",
		268: "Allows you to manage permanent upgrade slots.",
		325: "Cookie production from power clicks <b>+3%</b>.<br>Power clicks accumulate <b>1 minute faster</b>.",
		331: "The golden switch passively boosts production.",
		332: "The golden switch passively boosts production.",
		531: "Cookie production <b>+1%</b>.",
		640: "Cookie production from power click buffs <b>+2%</b>.<br>Must own Power clicks.",
		645: "Cookie production <b>+3%</b>.",
		776: "Cookie production <b>+1%</b>.<q>Distances nullified.</q>"
	};
	[274,275,276,277,278,279,280].forEach(function (id) {
		var levels = {274: ["28", "10"], 275: ["26", "15"], 276: ["24", "20"],
			277: ["22", "25"], 278: ["20", "30"], 279: ["18", "35"], 280: ["16", "40"]};
		upgradeDescriptions[id] = "Power clicks produce offline cookies every <b>" + levels[id][0] +
			" minutes</b>.<br>Offline power-click capacity <b>" + levels[id][1] + "</b>.";
	});
	[353,354,355,356,357,358,359].forEach(function (id) {
		var index = id - 353;
		var clicks = [3,4,5,6,7,8,9][index];
		var boost = [6,7,8,9,10,11,12][index];
		var duration = [15,20,25,30,35,40,45][index];
		upgradeDescriptions[id] = "Power clicks give <b>" + clicks + " times</b> as many cookies.<br>" +
			"Cookie production <b>+" + boost + "%</b> for <b>" + duration + " seconds</b>.";
	});
	[182,183,184,185,209].forEach(function (id) {
		upgradeDescriptions[id] = "Adds this biscuit to your seasonal cookies.";
	});
	Game.getMobileUpgradeDescription = function (upgrade) {
		if (!Game.mobileMode) { return undefined; }
		if (upgradeDescriptions[upgrade.id]) { return upgradeDescriptions[upgrade.id]; }
		var desc = upgrade.desc;
		if (!desc) { return undefined; }
		desc = desc.replace(/Clicking/gi, "Tapping")
			.replace(/The mouse/gi, "Tapping")
			.replace(/buildings?/gi, "objects")
			.replace(/Grandmas are twice as efficient\./g, "Grandma production doubled.")
			.replace(/you own/g, "how many eggs you've found")
			.replace(/per You/g, "per you");
		desc = desc.replace(/<div class="unshackled">[\s\S]*?<\/div><div class="line"><\/div>/, "");
		return desc;
	};

	Game.isMobileUpgradeUnlockedByRules = function (upgrade) {
		if (!Game.mobileMode) { return false; }
		if (upgrade.id === 152) {
			return byId("cookiesBaked").parsedValue >= 25 && Game.season === "christmas";
		}
		if (upgrade.pool === "tech") {
			var chain = Game.UpgradesByPool.tech || [];
			var index = chain.indexOf(upgrade);
			return index > 0 && chain[index - 1].getBought();
		}
		return false;
	};

	Game.syncMobileAchievementAndUpgradeRules = function () {
		var wake = Game.AchievementsById[0];
		if (wake) { wake.threshold = Game.mobileMode ? 100 : 1; }
	};
	Game.isMobileAchievementDefined = function (achievement) {
		return achievementRanges.some(function (range) {
			return achievement.id >= range[0] && achievement.id <= range[1];
		});
	};
	Game.isAchievementAvailable = function (achievement) {
		return !Game.mobileMode || (Game.isMobileAchievementDefined(achievement) && achievement.id !== 638);
	};
	Game.getAchievementName = function (achievement) {
		return Game.mobileMode && achievementNames[achievement.id] || achievement.dname;
	};
	Game.getMobileAchievementDescription = function (achievement) {
		if (!Game.mobileMode) { return undefined; }
		if (achievementDescriptions[achievement.id]) { return achievementDescriptions[achievement.id]; }
		var desc = achievement.desc;
		if (!desc) { return undefined; }
		if ([30,31,32,33,100,145,146,244,245,337,376,377,473,574,640].indexOf(achievement.id) !== -1) {
			desc = desc.replace(/from clicking/gi, "from tapping").replace(/from the mouse/gi, "from tapping");
		}
		desc = desc.replace(/([0-9]+(?:\.[0-9]+)?(?:e[+-]?[0-9]+))/gi, function (match) {
			var value = Number(match);
			return isFinite(value) && value >= 1e21 ? Game.abbreviateNumber(value, 0, true) : match;
		});
		return desc;
	};
	Game.getAchievementsTotal = function () {
		return Game.mobileMode ? 567 : Game.AchievementsTotal;
	};

	function idSet(s) {
		var result = {};
		s.split(",").forEach(function (id) { result[id] = true; });
		return result;
	}
	var buildings = idSet(buildingIds), grandmas = idSet(grandmaIds), synergies = idSet(synergyIds);
	var mouseIds = mice.split(",");
	function has(id) {
		var upgrade = Game.UpgradesById[id];
		return !!(upgrade && upgrade.getBought());
	}
	function aura(name) {
		return Game.auraMult(name);
	}
	function amount(id) {
		return Game.ObjectsById[id] ? Game.ObjectsById[id].getAmount() : 0;
	}

	var buildingTotals = {72: 100, 73: 500, 83: 1000, 127: 2000, 526: 5000, 527: 7500, 581: 10000};
	var upgradeTotals = {74: 20, 75: 50, 90: 100, 128: 200, 528: 300, 529: 400, 582: 500, 583: 600};
	var minimumBuildings = {91: 100, 131: 150, 129: 200, 242: 250, 273: 300, 392: 350,
		393: 400, 394: 450, 395: 500, 466: 550, 530: 600, 575: 650, 599: 700};
	var eggNames = ["Chicken egg", "Duck egg", "Turkey egg", "Quail egg", "Robin egg", "Ostrich egg",
		"Cassowary egg", "Salmon roe", "Frogspawn", "Shark egg", "Turtle egg", "Ant larva",
		"Golden goose egg", "Faberge egg", "Wrinklerspawn", "Cookie egg", "Omelette",
		"Chocolate egg", "Century egg", '"egg"'];
	var halloweenNames = ["Skull cookies", "Ghost cookies", "Bat cookies", "Slime cookies",
		"Pumpkin cookies", "Eyeball cookies", "Spider cookies"];
	var christmasNames = ["Christmas tree biscuits", "Snowflake biscuits", "Snowman biscuits", "Holly biscuits",
		"Candy cane biscuits", "Bell biscuits", "Present biscuits"];
	var fortuneIds = "621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,698,763,861,638,639,640,641,642".split(",");

	function unlockedCount(names) {
		return names.reduce(function (count, name) {
			var upgrade = Game.GetUpgrade(name);
			return count + Number(!!upgrade && upgrade.getUnlocked());
		}, 0);
	}

	// Only check conditions for which the calculator has current state; historical
	// events such as clicks and cookies made by individual buildings remain saved state.
	Game.awardMobilePurchaseAchievements = function (cpsObj, earnedAchs) {
		var amounts = Game.ObjectsById.map(function (building) { return building.getAmount(); });
		var totalBuildings = amounts.reduce(function (total, n) { return total + n; }, 0);
		var leastBuildings = Math.min.apply(null, amounts);
		var totalUpgrades = Game.HasMobileUpgrade(875) ? 1 : 0;
		Game.UpgradesById.forEach(function (upgrade) {
			if (Game.isMobileUpgrade(upgrade) && upgrade.pool !== "prestige" &&
				upgrade.pool !== "toggle" && upgrade.getBought()) { totalUpgrades++; }
		});
		var grandmaCount = Object.keys(grandmas).filter(has).length;
		var kittenCount = kittens.filter(function (kitten) { return kitten[0] !== 291 && kitten[0] !== 641 && has(kitten[0]); }).length;
		var eggs = Game.season === "easter" ? unlockedCount(eggNames) : 0;
		var fortuneComplete = fortuneIds.every(has);
		var baked = byId("cookiesBaked").parsedValue;
		var earned = 0;

		Game.AchievementsById.forEach(function (achieve) {
			if (!Game.isAchievementAvailable(achieve) || achieve.getWon()) { return; }
			var id = achieve.id;
			var met = false;
			if (achieve.groups.bankAch) {
				met = baked >= achieve.threshold;
			} else if (achieve.groups.cpsAch) {
				met = cpsObj.unbuffedCookiesPs >= achieve.threshold;
			} else if (achieve.buildingTie && achieve.tier) {
				met = achieve.buildingTie.getAmount() >= Game.Tiers[achieve.tier].achievUnlock;
			} else if (achieve.groups.cursor) {
				met = amounts[0] >= achieve.groups.cursor;
			} else if (id in buildingTotals) {
				met = totalBuildings >= buildingTotals[id];
			} else if (id in upgradeTotals) {
				met = totalUpgrades >= upgradeTotals[id];
			} else if (id in minimumBuildings) {
				met = leastBuildings >= minimumBuildings[id];
			} else {
				switch (id) {
				case 64: met = leastBuildings >= 1; break;
				case 65: met = amounts.every(function (n, i) { return n >= Math.min(128, Math.pow(2, amounts.length - i - 1)); }); break;
				case 66: met = amounts.every(function (n, i) { return n >= (amounts.length - i) * 10; }); break;
				case 81: met = grandmaCount >= 7; break;
				case 431: met = grandmaCount >= 14; break;
				case 103: met = has(133); break;
				case 108: met = Game.season === "halloween" && unlockedCount(halloweenNames) === halloweenNames.length; break;
				case 109: met = Game.Get("santaLevel") >= 6; break;
				case 110: met = Game.Get("santaLevel") >= 14; break;
				case 111: met = Game.season === "christmas" && unlockedCount(christmasNames) === christmasNames.length; break;
				case 130: met = Game.GetUpgrade("Prism heart biscuits").getBought(); break;
				case 133: met = baked >= 1e14; break;
				case 166: met = eggs >= 1; break;
				case 167: met = eggs >= 7; break;
				case 168: met = eggs >= 14; break;
				case 169: met = eggs >= eggNames.length; break;
				case 247: met = totalBuildings >= 3000 && totalUpgrades >= 300; break;
				case 248: met = amounts[0] + amounts[1] >= 777; break;
				case 430: met = totalBuildings >= 4000 && totalUpgrades >= 400; break;
				case 456: met = fortuneComplete; break;
				case 465: met = kittenCount >= 10; break;
				case 639: met = amounts[19] > 0 || baked >= 5.4e26; break;
				}
			}
			if (met) {
				achieve.setWon(true);
				if (Game.CountsAsAchievementOwned(achieve.pool)) {
					Game.Set("AchievementsOwned", Game.Get("AchievementsOwned") + 1);
				}
				if (Game.predictiveMode) { earnedAchs.push(achieve); }
				earned++;
			}
		});
		return earned;
	};

	function tierMult(building) {
		var mult = 1, i, upgrade, tier;
		for (i in building.tieredUpgrades) {
			upgrade = building.tieredUpgrades[i];
			if (!buildings[upgrade.id] || !upgrade.getBought()) { continue; }
			tier = Game.Tiers[upgrade.tier];
			var boost = 2;
			if (building.id && Game.HasUpgrade(building.unshackleUpgrade) && tier && Game.HasUpgrade(tier.unshackleUpgrade)) {
				boost += building.id === 1 ? 0.5 : (20 - building.id) * 0.1;
			}
			mult *= boost;
		}
		for (i = 0; i < building.synergies.length; i++) {
			upgrade = building.synergies[i];
			if (synergies[upgrade.id] && upgrade.getBought()) {
				mult *= upgrade.buildingTie1 === building ? 1 + 0.05 * upgrade.buildingTie2.getAmount() : 1 + 0.001 * upgrade.buildingTie1.getAmount();
			}
		}
		if (building.fortune && building.fortune.id <= 861 && building.fortune.getBought()) { mult *= 1.07; }
		if (building.grandmaSynergy && grandmas[building.grandmaSynergy.id] && building.grandmaSynergy.getBought()) {
			mult *= 1 + amount(1) * 0.01 / (building.id - 1);
		}
		return mult;
	}

	// Mobile-only upgrades and buffs are kept separately by the importer.
	Game.CalculateMobileGains = function (heavenlyOverride) {
		var i, id, mult, key, buff, sum = 0, base = 0;
		var cookieMult = 1;
		for (key in cookieIds) {
			cookieIds[key].split(",").forEach(function (cookieId) {
				if (has(cookieId)) { cookieMult *= 1 + Number(key) / 100; }
			});
		}
		[169, 170, 171, 172, 173, 174, 645].forEach(function (cookieId) {
			if (has(cookieId)) { cookieMult *= 1 + (2 + (Game.HasUpgrade("Starlove") ? 1 : 0)) / 100; }
		});
		if (has(426)) { cookieMult *= 1 + Math.floor((Date.now() - new Date(2013, 7, 8).getTime()) / 31536000000) / 100; }
		var nonCursor = 0;
		for (i = 1; i < baseCps.length; i++) { nonCursor += amount(i); }
		var fingers = Game.HasUpgrade("Thousand fingers") ? 0.1 : 0;
		var fingersUpgrades = ["Million fingers", "Billion fingers", "Trillion fingers", "Quadrillion fingers", "Quintillion fingers", "Sextillion fingers", "Septillion fingers", "Octillion fingers", "Nonillion fingers", "Decillion fingers", "Undecillion fingers"];
		fingersUpgrades.forEach(function (name, index) {
			if (Game.HasUpgrade(name)) { fingers *= index === 0 ? 5 : index === 1 ? 10 : 20; }
		});
		if (Game.HasUpgrade("Unshackled cursors")) { fingers *= 25; }
		fingers *= nonCursor;
		var fingerMult = Math.pow(2, Number(has(0)) + Number(has(1)) + Number(has(2)));
		var result = {cookiesPs: 0, cookiesPsBase: 0, cookiesPsByType: {}, cookiesMultByType: {}, milkMult: 1, addCpsBase: 0};
		for (i = 0; i < baseCps.length; i++) {
			var building = Game.ObjectsById[i];
			if (!building) { continue; }
			var individual = baseCps[i];
			mult = tierMult(building);
			if (i === 0) { individual = (individual + fingers) * fingerMult; }
			if (i === 1) {
				for (id in grandmas) { if (has(id)) { mult *= 2; } }
				if (has(64)) { mult *= 4; }
				if (has(67)) { mult *= 2; }
				if (has(162)) { mult *= 2; }
				if (has(69)) { individual += 1 + 0.02 * amount(1); }
				if (has(71)) { individual += 1 + 0.02 * amount(1); }
				if (has(73)) { individual += 1 + 0.05 * amount(10); }
				mult *= 1 + aura("Elder Battalion") * 0.01 * nonCursorWithoutGrandmas();
			}
			individual *= mult;
			var total = individual * amount(i);
			if (!Game.predictiveMode) { building.storedCps = individual; building.storedTotalCps = total; }
			result.cookiesPsByType[building.name] = total;
			sum += total;
			base += baseCps[i] * amount(i);
		}
		function nonCursorWithoutGrandmas() {
			var total = amount(0) + nonCursor - amount(1);
			return total;
		}
		result.cookiesPsBase = base;
		result.buildingCps = sum;
		var milk = Game.Get("AchievementsOwned") / 25;
		var milkPower = (Game.HasUpgrade("Santa's milk and cookies") ? 1.05 : 1) * (1 + aura("Breath of Milk") * 0.05);
		var catMult = 1;
		kittens.forEach(function (kitten) { if (has(kitten[0])) { catMult *= 1 + kitten[1] * milk * milkPower; } });
		result.milkProgress = milk;
		result.milkMult = milkPower;
		result.cookiesMultByType.kittens = catMult;
		result.cookiesMultByType.cookie = cookieMult;
		var cpsMult = cookieMult;
		[[153, 1.15], [154, 1.15], [155, 1.01], [156, 1.01], [168, 1.2], [648, 1.03], [638, 1.01], [639, 1.07], [65, 1.01], [66, 1.02], [68, 1.03], [70, 1.04], [72, 1.05], [84, 0.95], [395, 1.1], [396, 1.1]].forEach(function (pair) {
			if (has(pair[0])) { cpsMult *= pair[1]; }
		});
		var eggMult = 1;
		for (i = 210; i <= 221; i++) { if (has(i)) { eggMult *= 1.01; } }
		if (Game.HasMobileUpgrade(875)) { cpsMult *= 1.06; }
		if (has(165)) { cpsMult *= 1 + 0.03 * Game.Get("santaLevel"); }
		if (has(228)) {
			var days = Math.min(100, Math.max(0, Math.floor((Date.now() - Game.startDate) / 10000) * 10 / 86400));
			eggMult *= 1 + 0.1 * (1 - Math.pow(1 - days / 100, 3));
		}
		result.cookiesMultByType.eggs = eggMult;
		cpsMult *= eggMult;
		if (has(331)) {
			var goldenCount = 0;
			if (has(365)) {
				var golden = ["Get lucky", "Lucky day", "Serendipity", "Heavenly luck", "Lasting fortune", "Decisive fate", "Lucky digit", "Lucky number", "Lucky payout", "Golden goose egg"];
				golden.forEach(function (name) { if (Game.HasUpgrade(name)) { goldenCount++; } });
			}
			cpsMult *= 1.5 + 0.1 * goldenCount;
		}
		cpsMult *= 1 + aura("Radiant Appetite");
		for (i = 0; i < Game.numGoldenCookies; i++) { cpsMult *= 1 + aura("Dragon's Fortune") * 1.23; }
		result.preMilkMult = cpsMult;
		cpsMult *= catMult;
		var heavenly = (has(129) ? 0.05 : 0) + (has(130) ? 0.2 : 0) + (has(131) ? 0.25 : 0) + (has(132) ? 0.25 : 0) + (has(133) ? 0.25 : 0);
		heavenly *= 1 + aura("Dragon God") * 0.05;
		if (typeof heavenlyOverride === "number" && isFinite(heavenlyOverride)) { heavenly = heavenlyOverride; }
		var prestige = 1 + 0.01 * Game.Get("prestige") * heavenly;
		var egg = has(229) ? 9 : 0;
		result.addCpsBase = egg / cpsMult;
		if (egg) { result.cookiesPsByType['"egg"'] = result.addCpsBase; }
		result.rawMult = cpsMult * prestige;
		result.rawCookiesPs = (sum * cpsMult + egg) * prestige;
		var buffMult = 1, clickBuff = 1, cursed = null, mappedBuildingBuffs = {};
		for (key in Game.Buffs) {
			buff = Game.Buffs[key];
			if (buff.type === "cursed finger" || key === "Cursed finger") {
				cursed = buff;
			} else if (buff.type === "building buff" || buff.type === "building debuff") {
				var buildingBuffName = (buff.type === "building buff" ? "buildingBuff" : "buildingDebuff") + buff.arg2;
				mappedBuildingBuffs[buildingBuffName] = true;
				var buildingFactor = 1 + amount(Number(buff.arg2)) / 10;
				buffMult *= buff.type === "building buff" ? buildingFactor : 1 / buildingFactor;
			} else if (typeof buff.multCpS === "number") { buffMult *= buff.multCpS; }
			if (typeof buff.multClick === "number") { clickBuff *= buff.multClick; }
		}
		(Game.mobileBuffs || []).forEach(function (b) {
			if (!(b.t > 0)) { return; }
			if (b.type === "powerClick") { buffMult *= b.p; }
			else if (b.type === "cursedFinger") { cursed = b; }
			else {
				var match = /^(buildingBuff|buildingDebuff)(\d+)$/.exec(b.type);
				if (match && !mappedBuildingBuffs[b.type]) {
					var factor = 1 + amount(Number(match[2])) / 10;
					buffMult *= match[1] === "buildingBuff" ? factor : 1 / factor;
				}
			}
		});
		result.buffMultCps = cursed ? 0 : buffMult;
		result.extraMult = result.buffMultCps;
		result.unbuffedExtraMult = 1;
		result.unbuffedGlobalCpsMult = result.rawMult;
		result.globalCpsMult = result.rawMult * result.buffMultCps;
		result.unbuffedCookiesPs = result.rawCookiesPs;
		result.cookiesPs = result.rawCookiesPs * result.buffMultCps;
		function clicks(cps, withBuffs) {
			var bonus = 0;
			mouseIds.forEach(function (mouse) { if (has(mouse)) { bonus += cps * 0.01; } });
			if (has(642)) { bonus += cps * 0.01; }
			var clickMult = (has(164) ? 1.1 : 1) * (has(225) ? 1.1 : 1) * (has(290) ? 1.1 : 1) * (has(649) ? 1.03 : 1) * (1 + aura("Dragon Cursor") * 0.05);
			return (fingerMult + fingers + bonus) * clickMult * (withBuffs ? clickBuff : 1);
		}
		result.unbuffedCookiesPerClick = clicks(result.unbuffedCookiesPs, false);
		result.cookiesPerClick = cursed ? (typeof cursed.tm === "number" ? result.rawCookiesPs * buffMult * cursed.tm : cursed.power || 0) : clicks(result.cookiesPs, true);
		result.unbuffedCookiesPsPlusClicks = result.unbuffedCookiesPs + result.unbuffedCookiesPerClick * Game.clicksPs;
		result.cookiesPsPlusClicks = result.cookiesPs + result.cookiesPerClick * Game.clicksPs;
		return result;
	};
}());
