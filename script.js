var users=[];
var selectedindex=null;
$(document).ready(function(){
    $('#registration').on('submit',function(e){
        e.preventDefault();
        var userdataformatal=[]
        var userdata=$(this).serializeArray()
        $.map(userdata,function(n,i){
            userdataformatal[n["name"]]=n['value'];
        })
        console.log(userdataformatal)
        if(selectedindex!=null){
            users[selectedindex]=userdataformatal
        }
        else{
        users.push(userdataformatal)
        }
        refreshTable();
        this.reset();
        selectedindex=null;
    })

})

function refreshTable(){
    var tbody=$('#userlist')
    tbody.empty()
    if(users.length){
        let i=0;
        for(let user of users){
            const tr=`<tr>
            <td> ${user.name}</td>
            <td> ${user.email}</td>
            <td> <button class="btn btn-primary" onclick="edit_user(${i})"> edit </button>
            <button class="btn btn-danger" onclick="delete_user(${i})"> delete</button></td>
            </tr>`
            tbody.append(tr)
            i++;
        }

    }
}

function delete_user(n){
    users.splice(n,1);
    refreshTable()
}

function edit_user(n){
selectedindex=n;
$('#name').val(users[n].name)
$('#email').val(users[n].email)

}


