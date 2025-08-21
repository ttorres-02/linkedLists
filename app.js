const nodeFactory = function(value){

    return{

        value: value,
        nextNode: null,

    };
}

const linkedListFactory = function(){

    return{

        head: null,
        tail: null,
        length: 0,
        
        //functions

        append: function(value){
            if(this.length == 0){
                let firstElement = nodeFactory(value);
                this.head = firstElement;
                this.tail = firstElement;
                this.length++
            }else{
                let elementToAppend = nodeFactory(value);
                this.tail.nextNode = elementToAppend;
                this.tail = elementToAppend
                this.length++
            }
        },
        prepend: function(value){

            let elementToPrepend = nodeFactory(value);
            elementToPrepend.nextNode = this.head.nextNode;

            this.head = elementToPrepend;
            this.length++

        },
        returnIndex: function(index){
            
            let head = this.head;
            let counter = 0
            
            while(counter < index + 1){
                if(counter == index){
                    return head
                }else{
                head = head.nextNode
                counter++
                }}    
        }, 
        pop: function(){

            let head = this.head;
            let counter = 0;
            let length = this.length

            while(counter < length){

                if(counter == (length - 2)){

                    this.tail = head
                    this.tail.nextNode = null;
                    this.length--
                    return
                }else{

                    head = head.nextNode;
                    counter++
                }                
            }

        },
        contains: function(value){

            let head = this.head;
            let counter = 0
            let length = this.length
            
            while(counter < length){
                if(head.value == value){
                    return true
                }else{
                head = head.nextNode
                counter++

                }}
            
                return false

        },
        find: function(value){

            let head = this.head;
            let counter = 0
            let length = this.length
            
            while(counter < length){
                if(head.value == value){
                    return counter
                }else{
                head = head.nextNode
                counter++

                }}

                return false

        },
        toString: function(){

            let head = this.head;
            let counter = 0
            let length = this.length
            let stringified = ''
            
            while(counter < length){
            

                stringified = stringified + '( ' + head.value + ' ) -> ';
                head = head.nextNode
                counter++
            
            }

                return stringified
        }
        


    }

}




let myList = linkedListFactory()


myList.append('hola');
myList.append('vamos river');
myList.append('vamos almirante');
myList.append('esto deberia estar ultimo');
myList.append('esto viene desp que lo utlimo')


