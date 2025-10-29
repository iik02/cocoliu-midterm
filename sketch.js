let columSize;
let baseSize = 20; //第一圆
let amplitude = 5;
let angle = 0;       
let speed = 1;    

let smallBase = 60;      // 第二圆
let smallAmplitude = 10; 

let midbaseSize = 90;      // 第三圆
let midAmplitude = 5; 

let bigBase = 120;      // 第四圆
let bigAmplitude = 10;

function setup() {
  createCanvas(400, 400);
  columSize = width/4; 
  angleMode(DEGREES);
  noStroke();
}

function draw() {
  background(231,232,234);
  rect();
  bigCircle(); //第四圆
  midcircle();//第三圆
  smallCircle(); //第二圆
  circlesRow();//第一圆
  
  angle += speed;
}

function smallCircle() {
  // 第二圆
  let s11 = smallBase + sin(angle * 0.5) * smallAmplitude;
  let s22 = smallBase + sin(angle * 1) * smallAmplitude;
  let s33 = smallBase + sin(angle * 1.5) * smallAmplitude;
  let s44 = smallBase + sin(angle * 2) * smallAmplitude;
  
  if (s11 > 55) {  
    fill(44, 46, 140); // 呼吸到大
  } else {
    fill(53, 157, 210); // 缩小时
  }
  circle(100, 300, s11); //左下
  if (s22 > 55) {  
    fill(183, 225, 232); 
  } else {
    fill(118, 207, 231); 
  }
  circle(100, 100, s22); //左上
  if (s33 > 55) {  
    fill(69, 54, 120);
  } else {
    fill(44, 46, 137); 
  }
  circle(300, 300, s33); //右下
  if (s33 > 55) {  
    fill(240, 122, 140); 
  } else {
    fill(241, 97, 139); 
  }
  circle(300, 100, s44); //右上
}

function circlesRow(){
 let offset = columSize; //第一圆

  let s1 = baseSize + sin(angle * 0.5 + 0) * amplitude;   
  let s2 = baseSize + sin(angle * 1 + 1) * amplitude;   
  let s3 = baseSize + sin(angle * 1.5 + 2) * amplitude;   
  let s4 = baseSize + sin(angle * 2 + 3) * amplitude;

  fill(26,15,88);//右下
  circle(200+offset,200+offset,s1); 
  fill(236,0,136);//右上
  circle(200+offset, 100, s2);
  fill(0,183,224);//左上
  circle(200-offset, 100, s3);
  fill(103,206,233);//左下
  circle(100, 200+offset, s4); 
}

function midcircle(){
 let offset = columSize; //第三圆

  let s111 = midbaseSize + sin(angle * 0.5 + 0) * midAmplitude;   
  let s222 = midbaseSize + sin(angle * 1 + 1) * midAmplitude;   
  let s333 = midbaseSize + sin(angle * 1.5 + 2) * midAmplitude;   
  let s444 = midbaseSize + sin(angle * 2 + 3) * midAmplitude;

  fill(74, 112, 148);
  circle(200+offset,200+offset,s111); 
  fill(223, 186, 155);
  circle(200+offset, 100, s222);
  fill(209, 217, 235);
  circle(200-offset, 100, s333);
  fill(135, 79, 159);
  circle(100, 200+offset, s444); 
}

function bigCircle(){
 let offset = columSize; //第四圆

  let s1111 = bigBase + sin(angle * 0.5 + 0) * bigAmplitude;   
  let s2222 = bigBase + sin(angle * 1 + 1) * bigAmplitude;   
  let s3333 = bigBase + sin(angle * 1.5 + 2) * bigAmplitude;   
  let s4444 = bigBase + sin(angle * 2 + 3) * bigAmplitude;

  fill(244,244,246); // 正方
  let squareSize = 190; 

  rectMode(CENTER); 

  rect(300,300, squareSize, squareSize); 
  rect(300,100, squareSize, squareSize); 
  rect(100,100, squareSize, squareSize); 
  rect(100,300, squareSize, squareSize); 

  fill(136,201,135);
  circle(200+offset,200+offset,s1111); 
  fill(212,228,176);
  circle(200+offset, 100, s2222);
  fill(231,222,233);
  circle(200-offset, 100, s3333);
  fill(173,140,191);
  circle(100, 200+offset, s4444); 

}
