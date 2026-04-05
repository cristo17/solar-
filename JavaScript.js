function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Fondo de estrellas (igual)
    for(let i=0;i<100;i++){
        ctx.fillStyle = 'white';
        ctx.fillRect(Math.random()*canvas.width, Math.random()*canvas.height, 1,1);
    }

    // Actualizar posiciones de planetas
    planetas.forEach(p => p.angle += p.speed);

    // Separar planetas detrás/delante
    const detras = [], delante = [];
    planetas.forEach(p=>{
        const x = sun.x + Math.cos(p.angle)*p.distance;
        const y = sun.y + Math.sin(p.angle)*p.distance/4;
        const scale = 0.7 + 0.3*(1 - Math.cos(p.angle));
        const radius = p.radius*scale;

        p.x = x;
        p.y = y;
        p.displayRadius = radius;

        if(Math.cos(p.angle) < 0) detras.push(p);
        else delante.push(p);
    });

    // Dibujar planetas detrás
    detras.forEach(p=>{
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.displayRadius, 0, Math.PI*2);
        ctx.fillStyle = p.color;
        ctx.fill();
    });

    // ---- Pulso suave usando Math.sin del tiempo ----
    const time = Date.now() * 0.000; // controla velocidad del pulso
    const sunRadiusAnim = sun.radius * (1 + 0.15 * Math.sin(time)); // 0.15 = amplitud del pulso (15%)

    // Halo
    const gradient = ctx.createRadialGradient(sun.x, sun.y, sunRadiusAnim*0.6, sun.x, sun.y, sunRadiusAnim*1.5);
    gradient.addColorStop(0, 'rgba(255,200,0,1)');
    gradient.addColorStop(0.5, 'rgba(255,150,0,0.5)');
    gradient.addColorStop(1, 'rgba(255,100,0,0.1)');

    ctx.beginPath();
    ctx.arc(sun.x, sun.y, sunRadiusAnim*1.5, 0, Math.PI*2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Cuerpo central del Sol
    ctx.beginPath();
    ctx.arc(sun.x, sun.y, sunRadiusAnim, 0, Math.PI*2);
    ctx.fillStyle = 'orange';
    ctx.fill();

    // Partículas alrededor del Sol
    for(let i=0;i<30;i++){
        const angle = Math.random()*Math.PI*2;
        const dist = sunRadiusAnim*1.2 + Math.random()*10;
        const px = sun.x + Math.cos(angle)*dist;
        const py = sun.y + Math.sin(angle)*dist;
        ctx.beginPath();
        ctx.arc(px, py, Math.random()*2, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(255,220,0,0.6)';
        ctx.fill();
    }

    // Dibujar planetas delante
    delante.forEach(p=>{
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.displayRadius, 0, Math.PI*2);
        ctx.fillStyle = p.color;
        ctx.fill();
    });

    requestAnimationFrame(animate);
}