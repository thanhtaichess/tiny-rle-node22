f=require('fs');
f.writeFileSync((n=f.globSync('/input/*')[0]).replace(/in(.*)in$/,'out$1out'),(''+f.readFileSync(n)).replace(/(.)\1*/g,q=>q.length+q[0]).replace(/.*\n/,''))
