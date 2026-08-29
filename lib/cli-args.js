/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

function normalizeCliArgs(args) {
  if (!args.length)
    return ['--help'];

  const normalizedArgs = [...args];
  let commandIndex = 0;
  while (commandIndex < normalizedArgs.length && /^(?:-s|--session)=/.test(normalizedArgs[commandIndex]))
    commandIndex++;

  if (commandIndex === normalizedArgs.length)
    return [...normalizedArgs, '--help'];
  if (normalizedArgs[commandIndex].startsWith('-'))
    return normalizedArgs;

  if (normalizedArgs[commandIndex] === 'help')
    normalizedArgs[commandIndex] = '--help';
  else if (normalizedArgs[commandIndex] === 'version')
    normalizedArgs[commandIndex] = '--version';

  return normalizedArgs;
}

module.exports = { normalizeCliArgs };
