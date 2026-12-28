//Abstraction/Encapsulation


class BankAccount{
    // private / static -> property / method
    #balance;
    #PIN;
   
    constructor(name, bal, pin)
    {
        this.name = name
        this.#balance = bal
        this.#PIN = pin
    }


    // getter and setter

    getBalance(enteredPin)
    {
        if(!this.#validatePIN(enteredPin))
        {
            return
        }
        console.log(`Account Balance is ${this.#balance}`)
    }


    withdraw(enteredPin, amount)
    {
        if(!this.#validatePIN(enteredPin))
        {
            return
        }

        if(amount > this.#balance)
        {
            console.log(`Invalid amount, balance is ${this.#balance}`)
            return
        }

        if(amount < 100)
        {
            console.log("Please enter a number greater than 100rs")
            return
        }


        this.#balance -= amount
        console.log(`${amount} withdrawn, balance : ${this.#balance}`)


    }


    #validatePIN(enteredPin)
    {
        if(enteredPin != this.#PIN)
        {
            console.log("Invalid PIN")
            return false
        }

        return true
    }

}



const ba1 = new BankAccount("User 1", 2000, 1234)

ba1.getBalance(1234)
ba1.withdraw(1234, 9090)



//Inheritance
class Vehicle{
    constructor(brand,color,category)
    {
        this.brand=brand
        this.color=color
        this.category=category
    }
}

class LandVehicle extends Vehicle
{
    constructor(tyre,gc,hb,brand,color,category)
    {
        super(brand,color,category)
        this.tyre=tyre
        this.gc=gc
        this.hb=hb
    }
}
const lv1= new LandVehicle(4,100,true,"BMW","BLUE","PRIVATE")
console.log(lv1)