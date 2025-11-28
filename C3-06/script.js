const btnChange = document.querySelector('.btn-change');

btnChange.addEvebtListener('click', () => {
    btnChange.classList.add('done');

    btnChange.textContent = '完了';
});