function GlassCard({children,className=""}){

return(

<div

className={`
glass
rounded-3xl
p-8
transition-all
duration-500
hover:scale-[1.02]
hover:border-cyan-400
${className}
`}

>

{children}

</div>

)

}

export default GlassCard