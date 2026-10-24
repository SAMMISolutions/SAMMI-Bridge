function ytLiveTestMember(pullData) {
  const levelName = 'Some level name';
  pullData.addvalues({
    channel_url: `https://www.youtube.com/channel/${pullData.user_id}`,
    chat_id: 'e5LT2xEURi9BQzf2rLe5eB3325081929219850',
    level_name: levelName,
    // a new member has no milestone message and counts as the first month, same as live
    message: '',
    months: 1,
    raw_data: buildYouTubeRawData(pullData, 'newSponsorEvent', {
      snippet: {
        displayMessage: `${pullData.display_name} is a new member`,
        newSponsorDetails: {
          memberLevelName: levelName,
          isUpgrade: false,
        },
      },
      author: { isChatSponsor: true },
    }),
  });
  sendTriggerToSAMMI(
    22,
    `YouTube Member [test trigger] triggered by ${pullData.display_name}`,
    { amount: 1 },
    pullData,
  );
}
