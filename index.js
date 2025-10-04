function favouriteMovieGenre($value){

    if($value === 'regular'){
        return;
    }else if($value === 'military'){
        $body = document.getElementById('body');
        $body.style.fontFamily = 'Black Ops One';
        return;


    }



}

function favoriteFruie($value){
    if($value === 'regular'){
        return;
    }else if($value === 'tomato'){
        $body = document.getElementById('body');
        $body.style.backgroundColor = 'red';
        return;


    }
}

function favoriteMode($value){

    $body = document.getElementById('body');

    if($value === 'dark'){
        
        $body.style.backgroundColor = 'brown';
        return;

    }else if($value === 'light'){
        $body.style.backgroundColor = '#FFC0CB';
        return;

    }


const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (prefersDarkMode) {
        $body.style.backgroundColor = 'brown';
        return;
  // Apply dark mode styles or logic
} else {
        $body.style.backgroundColor = '#FFC0CB';
        return;
  // Apply light mode styles or logic
}

}

function favouriteEdgeStyle($value){
    $body = document.getElementById('body');


    if($value === 'round'){
        //alert('hello');
        $body.classList.add('round');
        return;
    }else{
        return;
    }


}





// favouriteMovieGenre('military');
// favoriteFruie('tomato');
// favoriteMode('');
// favouriteEdgeStyle('round');







