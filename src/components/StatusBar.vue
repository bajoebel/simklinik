<template>
  <div class="status-bar">
    <span>Online</span>
    <span>{{ time }}</span>
  </div>
</template>

<script>
export default{
  data(){
    return{ time:'' }
  },
  mounted(){
    this.update()
    setInterval(this.update,1000)
  },
  methods:{
    update(){
      this.time = new Date().toLocaleTimeString()
    }
  }
}
</script>

<style scoped>
.status-bar{
  position:fixed;
  right:20px;
  bottom:10px;
  color:#fff;
  font-size:12px;
}
</style>
