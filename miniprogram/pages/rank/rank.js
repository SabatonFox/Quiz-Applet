// pages/rank/rank.js
const db = wx.cloud.database();

Page({

    /**
     * 页面的初始数据
     */
    data: {
        rank: [],
    },

    timestampToTime(cjsj){
        //时间戳为10位需*1000，时间戳为13位的话不需乘1000
        var date = new Date(cjsj);
        var Y = date.getFullYear() + '/';
        var M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth()+1) : date.getMonth() + 1) + '/';
        var D = (date.getDate() < 10 ? '0'+date.getDate() : date.getDate()) + ' ';
        var h = (date.getHours() < 10 ? '0'+date.getHours() : date.getHours()) + ':';
        var m = (date.getMinutes() < 10 ? '0'+date.getMinutes() : date.getMinutes())+ ':';
        var s = (date.getSeconds() < 10 ? '0'+date.getSeconds() : date.getSeconds());
        return  Y + M + D + h + m + s;
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
        // 排行榜:
        // 将所有答题用户的最终结果, 降序排列, 展示头像和昵称以及答对的数量
        // 1. 如何获取用户的头像和昵称
        // 2. 当用户答题完成之后, 将其基本信息, 比如头像和昵称, 还有本次答对的题目
        // 数量存入云数据库中
        // 3. 在排行榜页面根据答对数量降序读取云数据库中的数据, 并展示 

        db.collection('answer').orderBy('num', 'desc').get({
            success: (res) => {
                const { data } = res;
                data.forEach(item => {
                    item.time = this.timestampToTime(item.time)
                });
                this.setData({
                    rank: res.data
                })
            }
        })
    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady() {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {

    },

    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide() {

    },

    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload() {

    },

    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh() {

    },

    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom() {

    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {

    }
})