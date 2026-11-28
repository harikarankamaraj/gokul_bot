const {Telegraf}=require('telegraf')
let dotenv=require('dotenv')
dotenv.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi Welcome')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.8270,77.0602)

})
bot.launch();
console.log('bot started')