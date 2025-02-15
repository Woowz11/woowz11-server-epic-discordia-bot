var L = null;

const SpecialChannels = {
	MediaChannel: "1340112332772216964",
	DaunChannel: "1339948188764733450",
	
	Install: function(L_){
		L = L_;
		
		L.Bot.on("messageCreate", async (m) => {
			if(L.MessageFromMainServer(m)&&m.author.id+""!=L.BotID){
				if(m.channel.id+""==SpecialChannels.MediaChannel){
					if ((m.attachments.size > 0 && m.content.length == 0) || L.ThatStringMediaLink(m.content)) {
						
					}else{
						await m.delete();
					}
				}
				
				if(m.channel.id==SpecialChannels.DaunChannel){
					m.react("🐔");
				}
			}
		});
	},
	
	ThatSpecialChannel: function(id){
		id = id+"";
		return id==SpecialChannels.MediaChannel;
	},
	
	RandomizeChatsPositions: async function(){
		const server = await L.GetServer();
		const chats = L.Chats.map(id => server.channels.cache.get(id)).filter(channel => channel);
		
		function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        const shuffledChannels = shuffleArray(chats);

        for (let i = 0; i < shuffledChannels.length; i++) {
            await shuffledChannels[i].setPosition(i);
        }

	}
};

module.exports = SpecialChannels;