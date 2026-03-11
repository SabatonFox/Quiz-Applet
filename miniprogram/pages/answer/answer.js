// pages/answer/answer.js
const db = wx.cloud.database();
var item1=0;
var item2;
var ans="";
var bo=0;
var itemarry=[];
var item1arry=[];
var tkanswer=[];
var num=-1;
var answernow1=[];
var boo=0;
var tkitemarry=[];
var pd=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

Page({
    /**
     * 页面的初始数据
     */
    

    data: {
        select: "",
        status: "",
        list: [],
        number: 0,
        answerNow: 0,
        //answerNow: getRandomInt(0,9),
        optionList: ["A", "B", "C", "D"],
        successNum: 0,
        failNum: 0,
        showButton: false,
        flagg: 0,
        tkans: "",
        disabled: false,
        ans: "",
        op: 0
    },
    gettkans(e) {
      const { value } = e.detail;
      this.setData({
          tkans: value
      })
  },

    selectAnswer1(e) //提交
    {
      boo=1;
      pd[this.data.number]=1;
      if (this.data.number > 9 && this.data.tkans != null) 
      {
        bo=1;
      }  
      if(bo===1)
      {
        console.log(this.data.tkans);
        console.log(e);
        //const { item } = e.currentTarget.dataset;
        // 1. 用户选择的是什么选项
        // 2. 这个选项是错误还是正确
        // 3. 给用户提示, 进行背景颜色的替换
        // 4. 跳转到下一个题目
      if(this.data.number < 10) {
        const answer = this.data.list[this.data.answerNow].answer;
      
      if (item1 === 1) {
        this.setData({
            flagg: 1,
            select: item2,
            status: "success",
            successNum: this.data.successNum + 1,
            showButton: true,
        })
        itemarry[this.data.number]=item2;
        item1arry[this.data.number]="success";
      } else {
        this.setData({
          flagg: 1,
            select: item2,
            status: "fail",
            failNum: this.data.failNum + 1,
            showButton: true,
        })
        itemarry[this.data.number]=item2;
        item1arry[this.data.number]="fail";
      }
    } else {
        if (this.data.tkans === "") {
          wx.showModal({
            title: '未填空',
            content: '请进行填空，填空完成后再提交',
            showCancel: false,
          })
        } else {
        const answer = this.data.list[this.data.answerNow].answer;
      // console.log(this.data.tkans);
      tkitemarry[this.data.number]=this.data.tkans;
       if (this.data.tkans === answer) {
         wx.showModal({
           title: '正确',
           content: '恭喜你答题正确！',
           showCancel: false,
         })
        this.setData({
          flagg: 1,
          disabled: true,
            successNum: this.data.successNum + 1,
            showButton: true,
        })
      } else {
        // 错误
        wx.showModal({
          title: '错误',
          content: '很可惜答题错误！',
          showCancel: false,
        })
        this.setData({
          flagg: 1,
          disabled: true,
            failNum: this.data.failNum + 1,
            showButton: true,
        })
    }
  }
}
}
  else
  {
      wx.showModal({
        title: "未选择",
        content: `您还没有选择一个选项哦，请选择后再提交`,
        showCancel: false,
    })
  }
},
    selectAnswer2(e)//正确答案
    {
      console.log(e);
      //  const { item } = e.currentTarget.dataset;
        // 1. 用户选择的是什么选项
        // 2. 这个选项是错误还是正确
        // 3. 给用户提示, 进行背景颜色的替换
        // 4. 跳转到下一个题目
       const answer = this.data.list[this.data.answerNow].answer;
      wx.showModal({
        title: "正确答案",
        content: `本题正确答案是：${answer}`,
        showCancel: false,
    })
},
    xyz1(e) //选择
    {
      console.log(e);
      item1=0;
      bo=1;
      const { item } = e.currentTarget.dataset;
      // 1. 用户选择的是什么选项
      // 2. 这个选项是错误还是正确
      // 3. 给用户提示, 进行背景颜色的替换
      // 4. 跳转到下一个题目
      const answer = this.data.list[this.data.answerNow].answer;
      item2=item;
      if (item === answer) {
        item1=1;
      } else {
        item1=0;
    }
      this.setData({
            select: item,
            status: "success1",
        })
    },
    selectAnswer3(e){//上一题
      if(this.data.number<=0)
      {
        wx.showModal({
          title: "",
          content: `已经是第一题了哦`,
          showCancel: false,
      })
      }
      else
      {
        if(this.data.number<=9)
        {
          setTimeout(() => {
            this.setData({
                flagg:1,
                number: this.data.number - 1,
                answerNow: this.data.answerNow - 1,
                
                select: itemarry[this.data.number-1],
                status: item1arry[this.data.number-1],
                
                // flagg : itemarry[this.data.number-1].flagg,
                // disabled: itemarry[this.data.number-1].disabled,
                
                // 随机题目
                // answerNow: this.data.answerNow + getRandomInt(1, confirm),
                showButton: true,
            })
         }, 0);
        }
        else if(this.data.number===10)
        {
          db.collection('question').get({
            success: (res) => {
                console.log(res);
                const { data } = res;
                this.setData({
                  list: data,
                  flagg:1,
                  number: this.data.number - 1,
                  answerNow: this.data.answerNow - 1,
                  
                  select: itemarry[this.data.number-1],
                  status: item1arry[this.data.number-1],
                  
                  // flagg : itemarry[this.data.number-1].flagg,
                  // disabled: itemarry[this.data.number-1].disabled,
                  
                  // 随机题目
                  // answerNow: this.data.answerNow + getRandomInt(1, confirm),
                  showButton: true,
              })
            }
          })
        }
        else
        {
          setTimeout(() => {
            this.setData({
                flagg : 1,
                disabled: true,
                number: this.data.number - 1,
                // 随机题目
                // answerNow: this.data.answerNow + getRandomInt(1, confirm),
                answerNow: this.data.answerNow - 1,
                tkans: tkitemarry[this.data.number-1],
                showButton: true,
            })
          }, 0);
        }
      }
  },   
    selectAnswer(e) {//下一题
        bo=0;
        if(this.data.number>num&&this.data.number<14&&pd[this.data.number+1]===0)
        {
          num=this.data.number-1;
          if(this.data.number<9)
          {
            boo=0;
            setTimeout(() => {
              this.setData({
                flagg : 0,
                disabled: false,
                number: this.data.number + 1,
                // 随机题目
                // answerNow: this.data.answerNow + getRandomInt(1, confirm),
                answerNow: this.data.answerNow + 1,
                status: "",
                select: "",
                tkans: "",
                showButton: false,
              })
            }, 0);
          }
          else if(this.data.number===9)
          {
            db.collection('tkquestion').get({
              success: (res) => {
                  console.log(res);
                  const { data } = res;
                  this.setData({
                    list: data,
                    flagg : 0,
                    tkans: "",
                    disabled: false,
                    number: this.data.number + 1,
                    // 随机数据
                    // answerNow: getRandomInt(1, confirm),
                    // 顺序答题
                    answerNow: this.data.answerNow + 1,
                    showButton: false,
                  })
              }
            })
          }
          else
          {
            setTimeout(() => {
              this.setData({
                  flagg : 0,
                  disabled: false,
                  number: this.data.number + 1,
                  // 随机题目
                  // answerNow: this.data.answerNow + getRandomInt(1, confirm),
                  answerNow: this.data.answerNow + 1,
                  status: "",
                  select: "",
                  tkans: "",
                  showButton: false,
              })
            }, 0);
          }
      }
        else if((this.data.number<=num||pd[this.data.number+1]===1)&&this.data.number<14)
        {
          if(this.data.number<9)
          {
            setTimeout(() => {
              this.setData({
                  flagg:1,
                  number: this.data.number + 1,
                  answerNow: this.data.answerNow + 1,
                  select: itemarry[this.data.number+1],
                  status: item1arry[this.data.number+1],
                  // flagg : itemarry[this.data.number-1].flagg,
                  // disabled: itemarry[this.data.number-1].disabled,
                  
                  // 随机题目
                  // answerNow: this.data.answerNow + getRandomInt(1, confirm),
                  showButton: true,
              })
            }, 0);
          }
          else if(this.data.number===9)
          {
            db.collection('tkquestion').get({
              success: (res) => {
                  console.log(res);
                  const { data } = res;
                  this.setData({
                    list: data,
                    flagg : 1,
                    tkans: tkitemarry[11],
                    disabled: true,
                    number: this.data.number + 1,
                    // 随机数据
                    // answerNow: getRandomInt(1, confirm),
                    // 顺序答题
                    answerNow: this.data.answerNow + 1,
                    showButton: true,
                  })
              }
            })
          }
          else 
          {
            setTimeout(() => {
              this.setData({
                  flagg : 1,
                  disabled: true,
                  number: this.data.number + 1,
                  // 随机题目
                  // answerNow: this.data.answerNow + getRandomInt(1, confirm),
                  answerNow: this.data.answerNow + 1,
                  tkans: tkitemarry[this.data.number+1],
                  showButton: true,
              })
            }, 0);
          }
        }
        else
        {
          if (this.data.number === 14) {
            num=0;
            boo=0;
            wx.showModal({
                title: "恭喜你",
                content: `你已完成所有题目, 共答对${this.data.successNum}道题, 共答错${this.data.failNum}道题, 请再接再厉!`,
                showCancel: false,
                success: () => {
                    // 1. 当前用户的昵称
                    // 2. 当前用户的头像
                    // 3. 本次答对的题目数量
                    // 4. 本次答题结束的时间
                    const { avatarUrl, nickName } = wx.getStorageSync('userInfo');
                    const num = this.data.successNum;
                    const time = new Date().getTime();
                    // 1. 数据库中有没有当前用户的答题记录
                    // 2. 如果有的话, 判断一下, 本次答对的数量是否大于数据库中的存储数据, 如果大于, 就进行替换
                    // 3. 如果没有的话, 直接进行add操作
                    const openid = wx.getStorageSync('openid');
                    db.collection('answer').where({
                        _openid: openid
                    }).get({
                        success: (res) => {
                            const { data } = res;
                            if (data.length > 0) {
                                if (data[0].num < num) {
                                    db.collection('answer').doc(data[0]._id).update({
                                        data: {
                                            num,
                                            time
                                        }
                                    })
                                }
                            } else {
                                db.collection('answer').add({
                                    data: {
                                        avatarUrl,
                                        nickName,
                                        num,
                                        time
                                    },
                                    success: (res) => {
                                        console.log(res);
                                        // 重复用户的数据, 如何操作?
                                        // 1. 全量添加
                                        // 2. 替换
                                        // 3. 取大
                                        // 如何本次答题的答对数量大于数据库中存储的数量
                                        // 就替换掉数据库中的数据, 否则不操作
                                    }
                                })
                            }
                            wx.navigateTo({
                                url: '../index/index',
                            })
                        }
                    })
                }
            })
        } else {
          var confirm = 9;
          if (this.data.number > 8) confirm = 17;
          if (this.data.number === 9) 
          {
            db.collection('tkquestion').get({
              success: (res) => {
                  console.log(res);
                  const { data } = res;
                  this.setData({
                    list: data,
                    flagg : 0,
                    tkans: "",
                    disabled: false,
                    number: this.data.number + 1,
                    // 随机数据
                    // answerNow: getRandomInt(1, confirm),
                    // 顺序答题
                    answerNow: this.data.answerNow + 1,
                    showButton: false,
                  })
              }
          })
        } else {
            setTimeout(() => {
              this.setData({
                  flagg : 0,
                  disabled: false,
                  number: this.data.number + 1,
                  // 随机题目
                  // answerNow: this.data.answerNow + getRandomInt(1, confirm),
                  answerNow: this.data.answerNow + 1,
                  status: "",
                  select: "",
                  tkans: "",
                  showButton: false,
              })
          }, 0);
        }
    }
  }
},
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
      item1=0;
      item2;
      ans="";
      bo=0;
      itemarry=[];
      item1arry=[];
      tkanswer=[];
      num=-1;
      answernow1=[];
      boo=0;
      tkitemarry=[];
      pd=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
        db.collection('question').get({
            success: (res) => {
                console.log(res);
                const { data } = res;
                this.setData({
                    list: data,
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