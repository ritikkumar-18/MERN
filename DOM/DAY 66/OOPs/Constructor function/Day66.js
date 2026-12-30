function Person(n,a,ct)
{
    this.name=n
    this.age=a
    this.city=ct
} 
Person.prototype.sayHi=function()
{
console.log("Hello")
}

const p1=new Person("A",22,"GZB")
console.log(p1)
p1.sayHi()