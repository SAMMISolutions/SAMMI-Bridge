        async SAMMITestTwitchExtensionPower(form) {
          const [name, userID] = await getNameFromInput(form.elements.name);
          // Only a real package can be picked, so a button built against this test keeps working
          // once viewers buy it. Everything is derived the way the backend derives it from the
          // receipt: the SKU carries the Bits cost as power_<bits>, base Power is bits * 2.5 and
          // the product's bonus Power comes on top. The backend also sends the SKU as
          // trigger_name - the trigger no longer filters on it, but buttons read it.
          const productSelect = form.elements.twitchExtensionPowerProduct;
          const product = productSelect.options[productSelect.selectedIndex];
          const sku = product.value;
          const bits = parseInt(sku.replace('power_', ''), 10);
          const bonusPower = parseInt(product.dataset.bonus, 10) || 0;
          const basePower = Math.round(bits * 2.5); // PowerPerBit = 2.5
          const totalPower = basePower + bonusPower;
          // trigger_type is added by SAMMI itself, not here.
          const pullData = {
            extension_user_id: 'ABCDEFG123456789',
            broadcaster_user_id: window.defaultTwitchUser.user_id,
            real_user_id: userID,
            display_name: name,
            trigger_name: sku,
            event_id: getRandomInt(100000, 999999),
            amount: totalPower,
            bits,
            base_power: basePower,
            bonus_power: bonusPower,
            new_balance: totalPower + 500, // pretend the viewer already held 500 Power
            sku,
            unlock_type: 'bits',
            unlocked_at: new Date().toISOString(),
            transaction_id: `test_${getRandomInt(100000, 999999)}`,
          };
          sendTriggerToSAMMI(
            57,
            `Twitch Extension - Power Unlock: ${sku}, ${totalPower} Power [test trigger]`, {
              // SAMMI filters this trigger by the Power amount, like the bits triggers, so the
              // Min/Max range in the trigger box is compared against this value. "trigger" stays
              // in for a Core from the beta, which still matched the SKU as a message.
              amount: totalPower,
              trigger: sku,
            },
            pullData,
          );
        }
