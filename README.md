        fetch('/api/get-time', { cache: 'no-store' }).then(res => res.json()).then(data => setData(data.time)).finally(() => setIsLoading(false))


ayni anda ayni yere 2 istek atinca 1.si normal surerken 2.istek 1.nin bitmesini bekliyor. cache:'no-store' bunu engelliyor.
bu bir cache mekanizmasi...