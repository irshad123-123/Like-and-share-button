let cl = console.log;

const likeBtn = document.getElementById('likeBtn')
const likeCount = document.getElementById('likeCount')
const shareBtn = document.getElementById('shareBtn')
const shareCount = document.getElementById('shareCount')

let count =0;
let isLike = false;

const onLikeBtn = ()=>{
    if(!isLike){
         count++
        isLike = true
    }else{
         count--
        isLike = false;
    }
    likeCount.textContent = count;
}

likeBtn.addEventListener('click', onLikeBtn)

let count1 = 0;
let isShare = false

const onShareBtn = ()=>{
if(!isShare){
    count1++
    isShare = true
}
shareCount.textContent = count1
}

shareBtn.addEventListener('click', onShareBtn)
