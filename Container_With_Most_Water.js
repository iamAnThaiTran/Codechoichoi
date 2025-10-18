var maxArea = function(height) {
    let l = height.length;
    if(l == 1) {
        return 0;
    }

    let left = 0;
    let right = l - 1;
    let ans = 0;
    while(left <= right) {
        ans = Math.max(ans, ((right - left) * Math.min(height[left], height[right])))
        if(height[left] > height[right]) {
            right --;
        } else {
            left ++;
        }
    }
    return ans;

};

console.log(maxArea([1,8,6,2,5,4,8,3,7]))

//can tim duong dau tien co do dai lon hon hoac bang cot dang xet
//tim duong cao nhat va xa nhat de ket hop voi canh dang xet