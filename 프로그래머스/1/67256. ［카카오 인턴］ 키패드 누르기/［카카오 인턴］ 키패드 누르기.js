// 왼손의 움직임과 오른손의 움직임을 메모
// 제한조건과함께

// '더 가깝다' = 2차원 배열상에서 이동한 거리 (7 -> 5면 2칸가야함. 경로는 중요하지 않음)
// 어쩔수없이 [i][j]로 해야하나?
// dictionary에 미리 저장해버리는게 낫나?
// 이런 상황일때 [i][j]에 따른 거리계산 공식없나?
    // 2 -> 7은 거리가 3칸인데
    // 2 : [0][1] 
    // 7 :[2][0]
    // x값 차이 + y값 차이로 되는거같기도
    // 

function solution(numbers, hand) {
    var answer = '';
    
    const forLeft = [1,4,7]
    const forRight = [3,6,9]
    const middle = [2,5,8,0]
    
    // console.log(1 in forLeft) // true
    // answer+='L'
    // console.log(answer+)
    
    // 2차원 배열
    const keypad = [
        [1,2,3],
        [4,5,6],
        [7,8,9],
        ['*',0,'#']
    ]
    
    // dictonary로 2차원 배열상 위치 저장
    const numMap = new Map();
    
    for (let i =0; i< 4; i++) {
        for (let j = 0; j< 3; j++) {
            numMap.set(keypad[i][j],[i,j]) // { 1 : [0,0], 2: [0,1], 3:[0,2], 4 :..... }
        }
    }
    
    let left = [3,0] // '*'에 두고 시작
    let right = [3,2] // '#'에 두고 시작
    
//     function dohand(kind) {
//         if (kind=='L') {
            
//         } else {
            
//         }
//     }
    
    // 반복하며 answer에 추가
    for (let i = 0; i<numbers.length; i++) {
        const num = numbers[i]
        const coord = numMap.get(num) // 1을 눌렀으면 coord = [0,0]
        
        let finger = '' // answer에 추가용
        
        // 아씨 하는 짓거리가 똑같은데?
        
        if (forLeft.includes(num)) {
            finger = "L"
            left = coord
                
        } else if (forRight.includes(num)) {
            finger = "R"
            right = coord
            
        } else { // 2,5,8,0
            // 기존 left와 right와 비교해 더 가까운지 확인
            const leftToNext = Math.abs(left[0]-coord[0]) + Math.abs(left[1]-coord[1])
            const rightToNext = Math.abs(right[0]-coord[0]) + Math.abs(right[1]-coord[1])
            // 같으면 hand 반영
            if (leftToNext == rightToNext) {
                if (hand==="left") {
                    finger = "L"
                    left = coord
                } else {
                    finger = "R"
                    right = coord
                }
            } else { // 더 작은 쪽으로
                
                if (leftToNext < rightToNext) {
                    finger = "L"
                    left = coord
                } else {
                    finger = "R"
                    right = coord
                }
            }
        }
        

        
        // 누른 손가락 answer에 추가
        answer += finger
    }
    
        
    
    return answer;
}

