function solution(record) {
    var answer = [];
    
    // record[i] : "Enter uid1234 Muzi"
    
    const userMap = new Map();
    
    // 그때그때 Map에 추가하는 일과
    for (let i = 0; i<record.length; i++) {
        const [type,id,name] = record[i].split(' ')
        // console.log(name) // name없는 leave는 undefined
        
        // Map에 추가
        // 순서도 중요한가? 
        
        if (type==="Enter") {
            // 새 닉네임으로 들어온 경우 고려
            userMap.set(id,name) // 걍 덮어씌우기
            
            
//             if (userMap.get(id) !== name) {
//                 userMap.set(id,name)
//             }
            
            // 그냥 들어온 경우
            answer.push([id,"님이 들어왔습니다."])
            // answer.push(id,"님이 들어왔습니다.")
        }
        
        if (type==="Leave") {
            answer.push([id,"님이 나갔습니다."])
        }
        
        if (type==="Change") {
            // 잘못된 입력이 안주어지니 들어온적도 없는 유저가 이름을 바꾸는 처리는 불필요
            userMap.set(id,name)
        }
    }
    
    // 마지막에 바꾸기? or 미리미리 바꾸기?
//     for (let i = 0; i < answer.length; i+=2) { // 0,2,4,...만 id일테니
        
//         answer[i] = userMap.get(answer[i])
//     }
    
    // 합치기
    for (let i = 0; i < answer.length; i++) {
        const [id,msg] = answer[i]
        
        answer[i] = userMap.get(id) + msg
    }
    
    
    return answer;
}
// 1. 나갔다 새 닉네임
// 2. 안나가고 닉 변경
// 기존에 출력되어있는 메시지의 닉네임 도 전부 변경됨 
    // 들어왔습니다와 나갔습니다가 모두 변경됨

// 동명이인?(중복)
    // 해시로 id별 이름을 저장해야할 듯
    // 필요한 저장소
    // 1. 해시 (id : 이름)
    // 2. 
    // 3. answer : 최종 출력문