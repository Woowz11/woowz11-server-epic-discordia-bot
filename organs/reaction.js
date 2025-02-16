var L = null;

const Reaction = {
	Install: function(L_){
		L = L_;
		
		L.Bot.on("messageCreate", async (m) => {
			if(L.BotCanRead(m)){
				if(Math.random()>0.95){
					await m.react(L.Emojes.at(Math.floor(Math.random()*L.Emojes.length)));
				}
				
				if(Math.random()>0.98){
					var otvet = [
						"привет)","я с тобой согласен!","я с тобой не согласен!","УМРИ!!!!","уйди","тебе тут не рады","сорри что влазию, но я думаю что вам пора уйди из интернета и удалить компьютер"
					];
					m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
				}
			}
		});
	}
};

module.exports = Reaction;