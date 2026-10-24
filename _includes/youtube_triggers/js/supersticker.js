function ytLiveTestSuperSticker(pullData) {
  const amount = parseInt(document.getElementById('YTLiveSuperStickerAmount').value, 10) || Math.ceil(Math.random() * 1000000);
  const tier = Math.ceil(Math.random() * 5);
  const stickerId = 'pearfect_hey_you_v2';
  const stickerText = 'Pear character turning around waving his hand, saying Hey you while lowering his glasses';
  // the amount is in micros of the purchase currency, so 1000000 is 1.00
  const amountAsString = `$${(amount / 1000000).toFixed(2)}`;
  pullData.addvalues({
    channel_url: `https://www.youtube.com/channel/${pullData.user_id}`,
    chat_id: 'e5LT2xEURi9BQzf2rLe5eB3325081929219850',
    amount,
    amount_as_string: amountAsString,
    currency: 'USD',
    tier,
    sticker_id: stickerId,
    sticker_text: stickerText,
    raw_data: buildYouTubeRawData(pullData, 'superStickerEvent', {
      snippet: {
        displayMessage: `${amountAsString} from ${pullData.display_name}`,
        superStickerDetails: {
          // YouTube sends amountMicros as a string
          amountMicros: String(amount),
          amountDisplayString: amountAsString,
          currency: 'USD',
          tier,
          superStickerMetadata: {
            stickerId,
            altText: stickerText,
            language: 'en_US',
          },
        },
      },
    }),
  });
  sendTriggerToSAMMI(
    21,
    `YouTube Super Sticker [test trigger] triggered by ${pullData.display_name}`,
    { amount },
    pullData,
  );
}
