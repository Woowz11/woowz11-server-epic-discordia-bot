var L = null;

const UserJokes = {
	Install: function(L_){
		L = L_;
		
		L.Bot.on("messageCreate", async (m) => {
			if(L.BotCanRead(m)){
				if(UserJokes.UserHasCurse(m.author,"idi-nahyi")){
					m.reply("ИДИ НАХУЙ!");
				}
				
				if(UserJokes.UserHasCurse(m.author,"petuh")){
					m.react(Math.random()>0.5?"🐓":"🐔");
				}
			}
		});
	},
	
	CursedUsers: {},
	
	/*
	idi-nahyi : на каждое сообщение пользователя отвечает ИДИ НАХУЙ 
	petuh     : на каждое сообщение пользователя ставит реакцию петуха
	sosal?    : пишет пользователю каждые 10 секунды сосал? в лс
	*/
	
	CurseUser: function(user,curse,minutes,add){
		if(!UserJokes.CursedUsers[user.id]){
			UserJokes.CursedUsers[user.id] = {};
		}
		
		UserJokes.CursedUsers[user.id][curse] = (add==true?Math.max(UserJokes.CursedUsers[user.id][curse]+minutes,0):Math.max(minutes,0));
	},
	
	UpdateCurse: async function(){
		for (const userid of Object.keys(UserJokes.CursedUsers)){
			var curses = UserJokes.CursedUsers[userid];
			for (const curse of Object.keys(curses)){
				curses[curse] = Math.max(curses[curse]-0.1666,0);
				if(curses[curse]==0){
					curses[curse]=null;
				}
				
				if(curse=="sosal?"){
					const user = await L.Bot.users.fetch(userid);
					try{
						await user.send("СОСАЛ?");
					}catch(error){}
				}
			}
		}
	},
	
	UserHasCurse: function(user,curse){
		if(UserJokes.CursedUsers[user.id]){
			return UserJokes.CursedUsers[user.id][curse]!=null
		}
		return false;
	}
};

module.exports = UserJokes;