        async SAMMITestTwitchExtension(form) {
          const [name, userID] = await getNameFromInput(form.elements.name);
          const redemptionNames = [
'🎙️ Voicechanger',
'🌈 Rainbow Overlay',
'❄️ Freeze Frame',
'📺 VHS Filter',
'🐸 Meme Drop',
'📣 Shoutout Blast',
'👑 VIP Moment',
'⏱️ Add Timer',
'📢 TTS Message',
'📝 On-Screen Note',
'🎮 Game Challenge',
'🕹️ Random Input',
'🛑 Stop Everything',
'🎛️ Random Filter',
'🧍 Big Face Cam',
'🔍 Zoom Face Cam',
'🫥 Hide Camera',
'📷 Swap Camera',
'💬 Speech Bubble',
'🧃 Drink Reminder',
'🐾 Pet The Streamer',
'⚙️ Trigger Random Button',
'🎰 Slot Event',
'🎡 Spin The Wheel',
'🗳️ Start Poll'
          ];
          const amountInput = parseFloat(form.elements.twitchExtensionAmount.value);
          const amount = isNaN(amountInput) ? 100 : Math.min(Math.max(amountInput, 0), 999);
          const redemptionName = form.elements.twitchExtensionRedemptionName.value ||
            redemptionNames[getRandomInt(0, redemptionNames.length - 1)];
          const triggerName = form.elements.twitchExtensionTriggerName.value || redemptionName;
          // Mirrors exactly what a real redemption delivers, so a button built against this
          // test keeps working with actual viewers. Deliberately no user_name: the extension
          // never sends one. trigger_type is added by SAMMI itself, not here.
          const pullData = {
            extension_user_id: 'ABCDEFG123456789',
            broadcaster_user_id: window.defaultTwitchUser.user_id,
            real_user_id: userID,
            display_name: name,
            redemption_name: redemptionName,
            trigger_name: triggerName,
            amount,
            redeemed_at: new Date().toISOString(),
            event_id: getRandomInt(100000, 999999),
          };
          sendTriggerToSAMMI(
            48,
            `Twitch Extension - Redemption: ${triggerName} [test trigger]`, {
              trigger: triggerName,
            },
            pullData,
          );
        }
