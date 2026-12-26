class Vehicle{
    type='Land'
    door=2
}

var u=new Vehicle(Vehicle)
console.log(u)

var v=new Vehicle(Vehicle)
console.log(v)


class User{
    //name="Admin"
    //age=22
    //city="Delhi"

    constructor(name,age,city){
        this.name=name
        this.age=age
        this.city=city
    }

    sayhello(){
        console.log("hello!!!!")
    }
    introduce(){
        this.sayhello()
        console.log("My name is ",this.name,"and I live in " ,this.city)
    }
    }

    let u1= new User("R",22,"GZB")
    console.log(u1)
    u1.introduce()

    let u2=new User("S",22,"Delhi")
    console.log(u2)