<template>
  <view class="content">
    <view class="title">{{title}}</view>
	<view class="art-content">
		<rich-text class="richText" :nodes="strings"></rich-text>
	</view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      title: '',
	  strings: ''     
    }
  },
  onLoad(e) {
    console.log('接收参数', e)        
    this.newsid = e.newsid || ''

    uni.request({
      url: `https://unidemo.dcloud.net.cn/api/news/36kr/${this.newsid}`,
      method: 'GET',
      success: (res) => {
        console.log(res)   
        this.title = res.data.title;
		this.strings = res.data.content;
      },
      fail: (err) => {
        console.error('请求失败', err)
      }
    })
  }
}
</script>

<style>
	page {
	  background-color: #f5f5f5;
	  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
	}
	
	.content {
	  padding: 40upx 4%;
	  width: 92%;
	  background-color: #ffffff;
	  min-height: 100vh;
	  box-sizing: border-box;
	  margin: 0 auto;
	  display: flex;
	  flex-direction: column;
	  justify-content: space-between;
	}
	
	.title-container {
	  margin-bottom: 35upx; 
	  position: relative;
	  padding-bottom: 20upx;
	  display:flex;
	  flex-direction: column;
	  justify-content: space-between;
	}
	
	.title {
	  line-height: 1.5em;
	  font-weight: 700;
	  font-size: 40upx;
	  color: #2c3e50;
	  text-align: left; 
	  margin-bottom: 15upx; 
	  letter-spacing: 0.5upx; 
	}
	
	.meta-info {
	  color: #888888;
	  font-size: 24upx;
	  margin-top: 20upx;
	  display: flex;
	  justify-content: space-between;
	  padding-bottom: 15upx;
	  border-bottom: 1px solid #f0f0f0; 
	}
	
	.art-content {
	  color: #34495e;
	  font-size: 28upx;
	  line-height: 1.8em;
	  padding-top: 25upx; 
	}
	
	.richText {
	  width: 100%;
	}
	
	.richText p {
	  margin-bottom: 30upx;
	  text-align: justify;
	}
	
	.richText img {
	  width: 100% !important;
	  height: auto !important;
	  margin: 40upx 0;
	  border-radius: 10upx;
	  display: block;
	}
	
	.richText blockquote {
	  border-left: 4upx solid #007aff;
	  padding-left: 20upx;
	  color: #666666;
	  margin: 30upx 0;
	  font-style: italic;
	}
	
	.richText .editor-info {
	  color: #888888;
	  font-size: 24upx;
	  margin-bottom: 30upx;
	  padding-bottom: 20upx;
	  border-bottom: 1px dashed #eee;
	}
	
	.richText .extension {
	  background-color: #f9f9f9;
	  padding: 25upx;
	  border-radius: 8upx;
	  margin: 40upx 0;
	}
	
	.richText .extension-title {
	  color: #007aff;
	  font-weight: 600;
	  margin-bottom: 15upx;
	  font-size: 26upx;
	}
	
	@media (min-width: 768px) {
	  .content {
		max-width: 800px;
		padding: 50upx 5%;
	  }
	  
	  .title {
		font-size: 44upx;
	  }
	  
	  .title-container {
		margin-bottom: 45upx;
	  }
	  
	  .art-content {
		padding-top: 30upx;
		font-size: 30upx;
	  }
	  }


</style>