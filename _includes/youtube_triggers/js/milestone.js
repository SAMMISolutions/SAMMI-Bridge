function ytLiveTestMilestone(pullData) {
  const months = parseInt(document.getElementById('YTLiveMilestoneMonth').value, 10) || Math.ceil(Math.random() * 10);
  const level_name = document.getElementById('YTLiveMilestoneLevel').value || 'Some level name';
  const message = document.getElementById('YTLiveMilestoneMsg').value || SAMMI.generateMessage();
  pullData.addvalues({
    channel_url: `https://www.youtube.com/channel/${pullData.user_id}`,
    chat_id: 'e5LT2xEURi9BQzf2rLe5eB3325081929219850',
    level_name,
    message,
    months,
    raw_data: buildYouTubeRawData(pullData, 'memberMilestoneChatEvent', {
      snippet: {
        displayMessage: `${pullData.display_name} celebrates ${months} months of membership`,
        memberMilestoneChatDetails: {
          memberLevelName: level_name,
          memberMonth: months,
          userComment: message,
        },
      },
      author: { isChatSponsor: true },
    }),
  });
  sendTriggerToSAMMI(
    22,
    `YouTube Member Renewal [test trigger] triggered by ${pullData.display_name}`,
    // the month count is what the trigger's Min/Max range is compared against
    { amount: months },
    pullData,
  );
}
