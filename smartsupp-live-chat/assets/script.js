(function ($, document, undefined) {
	$(
		function () {
			var $content = $( '#content' ), $document = $( document );

			$document.on(
				'click',
				'.js-action-disable',
				function () {
					$content.load(
						'?page=smartsupp&ssaction=disable #content',
						{
							_nonce: $( this ).data( 'nonce' )
						}
					);
				}
			).on(
				'submit',
				'.js-login-form',
				function (event) {
					event.preventDefault();
					var $loader = $( this ).find( '.loader' ), $button = $( this ).find( 'button' ), $loginForm = $( '.js-login-form' );
					$button.hide();
					$loader.show();
					$content.load(
						'?page=smartsupp&ssaction=login #content',
						{
							email: $loginForm.find( 'input[name="email"]' ).val(),
							password: $loginForm.find( 'input[name="password"]' ).val(),
							_nonce: $loginForm.find( 'input[name="_nonce"]' ).val()
						},
						function () {
							$loader.hide();
							$button.show();
						}
					);
				}
			).on(
				'submit',
				'.js-code-form',
				function (event) {
					event.preventDefault();
					var $loader = $( this ).find( '.loader' ), $button = $( this ).find( 'button' ), $codeForm = $( '.js-code-form' );
					$button.hide();
					$loader.show();
					$content.load(
						'?page=smartsupp&ssaction=update #content',
						{
							code: $codeForm.find( 'textarea[name="code"]' ).val(),
							_nonce: $codeForm.find( 'input[name="_nonce"]' ).val()
						},
						function () {
							$loader.hide();
							$button.show();
						}
					);
				}
			);

			// advanced settings
			$document.on(
				'click',
				'.collapse',
				function () {
					$( this ).toggleClass( 'closed' );
					$( this ).next().slideToggle( 'fast' );
				}
			);

			// navbar responsive
			$document.on(
				'click',
				'.navbar-toggle, nav',
				function () {
					$( '.navbar-toggle' ).toggleClass( 'navbar-on' );
					$( 'nav' ).fadeToggle( "fast" );
					$( 'nav' ).removeClass( 'hide--up-md' );
				}
			);
		}
	);
})( jQuery, document );
