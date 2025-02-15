var L = null;

const MemoryModule = {
	Sqlite3: null,
	DataBasePath: "database",
	
	DataBase: {
		Messages: null
	},
	
	Install: function(L_){
		L = L_;
		MemoryModule.DataBasePath = L.Path.join(__dirname, MemoryModule.DataBasePath)+"/";
		L.CreateFolder(MemoryModule.DataBasePath);
		
		MemoryModule.Sqlite3 = require('sqlite3').verbose();
		MemoryModule.DataBase.Messages = new MemoryModule.Sqlite3.Database(MemoryModule.DataBasePath+"messages.db");
		MemoryModule.DataBase.Messages.serialize(() => {
			MemoryModule.DataBase.Messages.run("CREATE TABLE IF NOT EXISTS messages (id TEXT PRIMARY KEY, content TEXT, author_id TEXT, channel_id TEXT, guild_id TEXT)");
		});
	},
	
	SaveMessage: function(m){
		const s = MemoryModule.DataBase.Messages.prepare("INSERT OR REPLACE INTO messages (id, content, author_id, channel_id, guild_id) VALUES (?, ?, ?, ?, ?)");
		s.run(m.id, m.content, m.author.id, m.channel.id, m.guild.id);
		s.finalize();
	},
	
	GetMessage: async function(id){
		return new Promise((resolve, reject) => {
			MemoryModule.DataBase.Messages.get("SELECT * FROM messages WHERE id = ?", [id], (error, result) => {
				if(error){reject(error);}
				resolve(result);
			});
		});
	},
	
	UpdateMessage: function(id, newContent) {
        return new Promise((resolve, reject) => {
            MemoryModule.DataBase.Messages.run("UPDATE messages SET content = ? WHERE id = ?", [newContent, id], function(error) {
                if (error) {
                    reject(error);
                } else {
                    resolve(this.changes);
                }
            });
        });
    },
	
	RemoveMessage: function(id){
		return new Promise((resolve, reject) => {
            MemoryModule.DataBase.Messages.run("DELETE FROM messages WHERE id = ?", [id], function(error) {
                if (error) {
                    reject(error);
                } else {
                    resolve(this.changes);
                }
            });
        });
	}
};

module.exports = MemoryModule;