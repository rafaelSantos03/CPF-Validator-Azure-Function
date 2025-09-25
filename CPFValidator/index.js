module.exports = async function (context, req) {
    const cpf = req.query.cpf;

    function isValidCPF(strCPF) {
        strCPF = strCPF.replace(/[^\d]+/g,'');
        if(strCPF.length !== 11 || /^(\d)\1{10}$/.test(strCPF)) return false;
        let sum = 0;
        for(let i = 1; i <= 9; i++) sum += parseInt(strCPF.substring(i-1,i)) * (11-i);
        let rest = (sum * 10) % 11;
        if(rest === 10 || rest === 11) rest = 0;
        if(rest !== parseInt(strCPF.substring(9,10))) return false;
        sum = 0;
        for(let i = 1; i <= 10; i++) sum += parseInt(strCPF.substring(i-1,i)) * (12-i);
        rest = (sum * 10) % 11;
        if(rest === 10 || rest === 11) rest = 0;
        return rest === parseInt(strCPF.substring(10,11));
    }

    context.res = {
        status: 200,
        body: {
            cpf: cpf,
            valid: isValidCPF(cpf)
        }
    };
};
