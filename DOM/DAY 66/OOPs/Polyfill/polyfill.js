if(!Array.prototype.binarySearch)
{
    Array.prototype.binarySearch = function(tar)
    {
        let left = 0
        let right = this.length - 1

        while(left <= right)
        {
            let mid = Math.floor((left + right) / 2)

            if(this[mid] == tar)
            {
                return mid
            }
            else if(tar > this[mid])
            {
                left = mid  + 1
            }
            else
            {
                right = mid - 1
            }
        }

        return - 1
    }
}

Array.prototype.sum = function(arr)
{



    return 0
}



