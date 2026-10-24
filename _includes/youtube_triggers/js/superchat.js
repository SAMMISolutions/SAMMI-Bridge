function ytLiveTestSuperChat(pullData) {
  const amount = parseInt(document.getElementById('YTLiveSuperChatAmount').value, 10) || Math.ceil(Math.random() * 1000000);
  const tier = parseInt(document.getElementById('YTLiveSuperChatTier').value, 10) || Math.ceil(Math.random() * 5);
  const message = document.getElementById('YTLiveSuperChatMsg').value || SAMMI.generateMessage();
  // the amount is in micros of the purchase currency, so 1000000 is 1.00
  const amountAsString = `$${(amount / 1000000).toFixed(2)}`;
  pullData.addvalues({
    channel_url: `https://www.youtube.com/channel/${pullData.user_id}`,
    chat_id: 'e5LT2xEURi9BQzf2rLe5eB3325081929219850',
    amount,
    amount_as_string: amountAsString,
    currency: 'USD',
    message,
    tier,
    raw_data: buildYouTubeRawData(pullData, 'superChatEvent', {
      snippet: {
        displayMessage: `${amountAsString} from ${pullData.display_name}: "${message}"`,
        superChatDetails: {
          // YouTube sends amountMicros as a string
          amountMicros: String(amount),
          amountDisplayString: amountAsString,
          currency: 'USD',
          tier,
          userComment: message,
        },
      },
    }),
  });
  sendTriggerToSAMMI(
    20,
    `YouTube Super Chat [test trigger] triggered by ${pullData.display_name}`,
    { amount },
    pullData,
  );
}
