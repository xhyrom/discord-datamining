/**
  *  discord-dataming - powerful discord datamining, datamines discord
  *  Copyright (C) 2023 Jozef Steinhübl

  *  This program is free software: you can redistribute it and/or modify
  *  it under the terms of the GNU General Public License as published by
  *  the Free Software Foundation, either version 3 of the License, or
  *  (at your option) any later version.

  *  This program is distributed in the hope that it will be useful,
  *  but WITHOUT ANY WARRANTY; without even the implied warranty of
  *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
  *  GNU General Public License for more details.

  *  You should have received a copy of the GNU General Public License
  *  along with this program.  If not, see <https://www.gnu.org/licenses/>.
  * **/

import type { PushResult } from "simple-git";
import type { Sender } from ".";
import { getWebhookFromEnv, postToDiscord } from "../../../../utils.ts";
import { EmbedBuilder } from "@discordjs/builders";
import type { Build } from "../scripts/Build.ts";
import type { Channel } from "../../Channel.ts";
import type { Scripts } from "../scripts/index.ts";
import type { Stylesheets } from "../stylesheets/index.ts";
import type { File } from "../../../../File.ts";

export class HyrosCoffeeSender implements Sender {
  async send(
    result: PushResult,
    channel: Channel,
    build: Build,
    scriptFiles: Awaited<ReturnType<Scripts["files"]>>,
    stylesheetFiles: Awaited<ReturnType<Stylesheets["files"]>>,
    date: Date,
  ) {
    const importantScripts = [
      ...new Map(
        [
          scriptFiles.mainScript,
          scriptFiles.strings,
          scriptFiles.endpoints,
          scriptFiles.sentry,
        ]
          .filter((script): script is File => script !== null)
          .map((script) => [script.path, script]),
      ).values(),
    ];

    const embed = new EmbedBuilder()
      .setTitle(`${channel.name} Build`)
      .setColor(channel.color)
      .setTimestamp(date.getTime())
      .addFields(
        {
          name: "Build Number",
          value: build.buildNumber,
          inline: true,
        },
        {
          name: "Version Hash",
          value: build.versionHash,
          inline: true,
        },
        {
          name: "Built At",
          value: `<t:${Math.floor(date.getTime() / 1000)}> (<t:${Math.floor(
            date.getTime() / 1000,
          )}:R>)`,
          inline: true,
        },
        {
          name: "Scripts",
          value: [
            importantScripts
              .map((script) => this.formatScriptName(scriptFiles, script))
              .join("\n"),
            `*And ${
              scriptFiles.scripts.length - importantScripts.length
            } more...*`,
          ].join("\n"),
        },
        {
          name: "Stylesheets",
          // Discord lists hundreds of stylesheets in the html now, an embed field is limited to 1024 chars
          value: this.formatStylesheets(stylesheetFiles),
        },
      );

    await postToDiscord(
      getWebhookFromEnv("DISCORD_WEBHOOK_BUILDS"),
      result?.update?.hash.to,
      {
        content: "<@&1117194731328393396>",
        embeds: [embed.toJSON()],
      },
    );
  }

  formatStylesheets(stylesheetFiles: Awaited<ReturnType<Stylesheets["files"]>>) {
    const { stylesheets, mainStylesheet } = stylesheetFiles;
    if (stylesheets.length === 0 || !mainStylesheet) return "*None*";

    const more = stylesheets.length - 1;

    return [
      `${mainStylesheet.path} (main)`,
      ...(more > 0 ? [`*And ${more} more...*`] : []),
    ].join("\n");
  }

  formatScriptName(
    scriptFiles: Awaited<ReturnType<Scripts["files"]>>,
    script: File,
  ) {
    // main, strings and routes can all be the very same file (web.*.js)
    const roles: string[] = [];

    if (script.name === scriptFiles.mainScript.name) roles.push("main");

    if (script.name === scriptFiles.strings?.name) roles.push("strings");

    if (script.name === scriptFiles.endpoints?.name) roles.push("routes");

    if (script.name === scriptFiles.sentry?.name) roles.push("sentry");

    return `${script.path}${roles.length ? ` (${roles.join(", ")})` : ""}`;
  }
}
