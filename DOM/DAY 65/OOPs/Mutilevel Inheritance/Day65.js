class Parent{
    constructor(p1)
    {
        this.p1 = p1
    }
}


// single

class Child extends Parent{
    constructor(p1, p2)
    {
        super(p1)
        this.p2 = p2
    }
}



// heirarchal

class Child2 extends Parent{
    constructor(p1, p3)
    {
        super(p1)
        this.p3 = p3
    }
}


class GrandChild extends Child{
    constructor(p1, p2, p4)
    {
        super(p1, p2)
        this.p4 = p4
    }
}


const gc = new GrandChild(1,2,3)
console.log(gc)


