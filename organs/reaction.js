var L = null;

const Reaction = {
	Install: function(L_){
		L = L_;
		
		L.Bot.on("messageCreate", async (m) => {
			if(L.BotCanRead(m)){
				if(Math.random()>0.95){
					await m.react(L.Emojes.at(Math.floor(Math.random()*L.Emojes.length)));
				}
			}
		});
	}
};

module.exports = Reaction;