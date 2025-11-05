// Questions 1

// findMutualFriends(userId1, userId2, network)

// Return array of user IDs who are friends with both users
// Optimize for large networks (10,000+ users)

const network = {
  users: [
    {
      "userId": "U001",
      "name": "Alice",
      "friends": ["U002", "U003", "U004", "U005"],
      "followers": 1500,
      "posts": [
        { "postId": "P001", "likes": 150, "comments": 20 },
        { "postId": "P002", "likes": 200, "comments": 35 },
        { "postId": "P003", "likes": 180, "comments": 25 }
      ]
    },
    {
      "userId": "U002",
      "name": "Bob",
      "friends": ["U001", "U003", "U004", "U006", "U007"],
      "followers": 2300,
      "posts": [
        { "postId": "P004", "likes": 320, "comments": 45 },
        { "postId": "P005", "likes": 280, "comments": 38 }
      ]
    }
]
};



function findMutualFriends(userId1, userId2, network){
    let arr1 = network.users[0].friends;
    let arr2 = network.users[1].friends;

    let arr3 = [];
    // console.log(arr3);
    for(let i = 0;i<arr1.length;i++){

        for(let j=0;j<arr2.length;j++){
            if(arr1[i] == arr2[j]){
                arr3.push(arr1[i]);
            }
        }
    }
    console.log(arr3)
}

// ----------------------------------------------------------------------------------------
//  Questions 2 
// findMutualFriends(1,2,network);
// calculateInfluenceScore(userId, network)

// Score based on: followers count, engagement rate, friend connections
// Formula: (followers × 0.5) + (avgLikesPerPost × 0.3) + (mutualConnections × 0.2)
// Return normalized score (0-100)



function calculateInfluenceScore(userId, network){
    // let network;
    let followers_count = network.users[0].followers ; 
    const avgLikesPerPost = () => {
        let sum = 0;
        for(let i=0;i<network.users[0].posts.length;i++){
            sum = network.users[0].posts[i] + sum;
        }
        avg = sum / network.users[0].posts.length;
        // console.log(avg);
    }
    const avg_likes = avgLikesPerPost();

    const formula = (avg_likes,followers_count) => {
        // (followers × 0.5) + (avgLikesPerPost × 0.3)
        return ((followers_count*0.5) + (avg_likes*0.3))
    }
    console.log(formula(avg_likes, followers_count));
}


