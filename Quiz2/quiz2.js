answer1_result = 10 * 10 + 20 * 5
answer2_result = 9 ** 2 + 11 + 8
answer3_result = 20 * 5 + 2 / 2
answer4_result = 12 + 8 / 2 + 4
answer5_result = 2 ** 5 + 18 * 9

let total_score = 0
let score1 = null
let score2 = null
let score3 = null
let score4 = null
let score5 = null


function start_button(){
    alert("คุณสามารถทำควิซได้แล้ว")
    document.getElementById("quiz2_answer_input1").disabled = false;
    document.getElementById("quiz2_check_answer1").disabled = false;
    document.getElementById("start_btn").disabled = true;
}

function check_answer1() {
    var answer1_input = document.getElementById("quiz2_answer_input1").value;


    if (answer1_result==answer1_input) {
        document.getElementById("quiz2_point_score1").innerHTML = "คำตอบถูก";
        score1 = 1
    } else {
        document.getElementById("quiz2_point_score1").innerHTML = "คำตอบผิด";
        score1 = 0
    }

    document.getElementById("quiz2_answer_input1").disabled = true;
    document.getElementById("quiz2_check_answer1").disabled = true;
    document.getElementById("quiz2_answer_input2").disabled = false;
    document.getElementById("quiz2_check_answer2").disabled = false;
}

function check_answer2() {
    var answer2_input = document.getElementById("quiz2_answer_input2").value;


    if (answer2_result==answer2_input) {
        document.getElementById("quiz2_point_score2").innerHTML = "คำตอบถูก";
        score2 = 1
    } else {
        document.getElementById("quiz2_point_score2").innerHTML = "คำตอบผิด";
        score2 = 0
    }

    document.getElementById("quiz2_answer_input2").disabled = true;
    document.getElementById("quiz2_check_answer2").disabled = true;
    document.getElementById("quiz2_answer_input3").disabled = false;
    document.getElementById("quiz2_check_answer3").disabled = false;
}

function check_answer3() {
    var answer3_input = document.getElementById("quiz2_answer_input3").value;


    if (answer3_result==answer3_input) {
        document.getElementById("quiz2_point_score3").innerHTML = "คำตอบถูก";
        score3 = 1
    } else {
        document.getElementById("quiz2_point_score3").innerHTML = "คำตอบผิด";
        score3 = 0
    }

    document.getElementById("quiz2_answer_input3").disabled = true;
    document.getElementById("quiz2_check_answer3").disabled = true;
    document.getElementById("quiz2_answer_input4").disabled = false;
    document.getElementById("quiz2_check_answer4").disabled = false;
}

function check_answer4() {
    var answer4_input = document.getElementById("quiz2_answer_input4").value;


    if (answer4_result==answer4_input) {
        document.getElementById("quiz2_point_score4").innerHTML = "คำตอบถูก";
        score4 = 1
    } else {
        document.getElementById("quiz2_point_score4").innerHTML = "คำตอบผิด";
        score4 = 0
    }

    document.getElementById("quiz2_answer_input4").disabled = true;
    document.getElementById("quiz2_check_answer4").disabled = true;
    document.getElementById("quiz2_answer_input5").disabled = false;
    document.getElementById("quiz2_check_answer5").disabled = false;
}

function check_answer5() {
    var answer5_input = document.getElementById("quiz2_answer_input5").value;


    if (answer5_result==answer5_input) {
        document.getElementById("quiz2_point_score5").innerHTML = "คำตอบถูก";
        score5 = 1;
    } else {
        document.getElementById("quiz2_point_score5").innerHTML = "คำตอบผิด";
        score5 = 0;
    }

    document.getElementById("quiz2_answer_input5").disabled = true;
    document.getElementById("quiz2_check_answer5").disabled = true;
    document.getElementById("finish_btn").disabled = false;
}

function finish_button()
{
    alert("คุณควิซครบทุกข้อแล้ว")
    document.getElementById("finish_btn").disabled = true;
    document.getElementById("reset_btn").disabled = false;
    total_score = score1+score2+score3+score4+score5
    document.getElementById("quiz2_total_score").innerHTML = total_score;
}

function reset_button()
{
    document.getElementById("reset_btn").disabled = true;
    document.getElementById("start_btn").disabled = false;

    document.getElementById("quiz2_answer_input1").value = "";
    document.getElementById("quiz2_answer_input2").value = "";
    document.getElementById("quiz2_answer_input3").value = "";
    document.getElementById("quiz2_answer_input4").value = "";
    document.getElementById("quiz2_answer_input5").value = "";

    document.getElementById("quiz2_point_score1").innerHTML = "-";
    document.getElementById("quiz2_point_score2").innerHTML = "-";
    document.getElementById("quiz2_point_score3").innerHTML = "-";
    document.getElementById("quiz2_point_score4").innerHTML = "-";
    document.getElementById("quiz2_point_score5").innerHTML = "-";

    document.getElementById("quiz2_total_score").innerHTML = "-";

    total_score = 0
    score1 = null
    score2 = null
    score3 = null
    score4 = null
    score5 = null

}
