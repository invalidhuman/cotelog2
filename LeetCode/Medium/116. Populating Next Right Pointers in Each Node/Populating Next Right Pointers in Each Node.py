"""
# Definition for a Node.
class Node:
    def __init__(self, val: int = 0, left: 'Node' = None, right: 'Node' = None, next: 'Node' = None):
        self.val = val
        self.left = left
        self.right = right
        self.next = next
"""

class Solution:
    def connect(self, root: 'Optional[Node]') -> 'Optional[Node]':
        if root == None:
            return None

        queue = deque([root]) # 배열로 넣어야함. root는 숫자가 아니라 Node

        while queue:
            levelSize = len(queue) # 계속 queue에 새로 push해야하니 미리 이번 level에 몇 개 있는지 기록해두기

            for i in range(levelSize): # queue에 push,pop으로 변해도 그 노드만큼만 반복
                current = queue.popleft()

                # 다음 노드와 연결
                if i < levelSize - 1: # levelSize가 있어야 현재노드가 마지막인지 아닌지도 알 수 있음 
                    current.next = queue[0] # 어차피 순서대로 들어오고 들어온 순으로 나가니 첫번째꺼가 현재 노드의 다음 노드
                else:
                    current.next = None

                # 자식이 존재하면 큐에 추가
                if current.left:
                    queue.append(current.left)

                if current.right:
                    queue.append(current.right)

        return root
        