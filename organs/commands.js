var L = null;

const Commands = {
	Install: function(L_){
		L = L_;
		
		L.Bot.on("messageCreate", async (m) => {
			if(L.BotCanRead(m)){
				var content = m.content;
				var content_lower = content.toLowerCase();
				
				if(content_lower.startsWith("бот ")){
					content = content.slice(4);
					content_lower = content_lower.slice(4);
					
					var words = content_lower.split(' ');
					
					if(words[0] == "ответь"){
						m.reply("ну я и ответил, что дальше???");
					}
				}
			}
		});
	}
};

module.exports = Commands;