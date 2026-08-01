function createCounter(num){
    let n=num
    return{

        increment:function(){
            console.log(++num);
        },
        decrement:function(){
            
            console.log(--num);

            
        },
        reset:function(){
            
            console.log(n);
            
        }
    
    }

}
const counter = createCounter(0);
counter.increment();
counter.increment()
counter.decrement()
counter.reset(); 
counter.reset()

